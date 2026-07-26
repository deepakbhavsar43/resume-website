from dotenv import load_dotenv
from pathlib import Path
import os

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

import asyncio
import logging
import re
from datetime import datetime, timezone, timedelta
from typing import List, Optional, Annotated

import bcrypt
import jwt
import resend
from bson import ObjectId
from fastapi import FastAPI, APIRouter, HTTPException, Depends, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr, ConfigDict, BeforeValidator
from starlette.middleware.cors import CORSMiddleware

# ----------------------------------------------------------------------------
# Config / DB
# ----------------------------------------------------------------------------
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

JWT_SECRET = os.environ['JWT_SECRET']
JWT_ALGORITHM = "HS256"
ACCESS_TOKEN_HOURS = 24 * 7

resend.api_key = os.environ.get('RESEND_API_KEY')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
CONTACT_NOTIFY_EMAIL = os.environ.get('CONTACT_NOTIFY_EMAIL', os.environ.get('ADMIN_EMAIL'))

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger("portfolio")

app = FastAPI(title="Deepak Bhavsar Portfolio API")
api_router = APIRouter(prefix="/api")
security = HTTPBearer(auto_error=False)


# ----------------------------------------------------------------------------
# Mongo helpers
# ----------------------------------------------------------------------------
def _validate_object_id(v):
    if isinstance(v, ObjectId):
        return str(v)
    return str(v)


PyObjectId = Annotated[str, BeforeValidator(_validate_object_id)]


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


# ----------------------------------------------------------------------------
# Auth utils
# ----------------------------------------------------------------------------
def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))
    except Exception:
        return False


def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "type": "access",
        "exp": datetime.now(timezone.utc) + timedelta(hours=ACCESS_TOKEN_HOURS),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


async def get_current_admin(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(security),
) -> dict:
    if credentials is None or not credentials.credentials:
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = credentials.credentials
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        try:
            user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        except Exception:
            raise HTTPException(status_code=401, detail="Invalid token")
        if not user or user.get("role") != "admin":
            raise HTTPException(status_code=401, detail="Admin not found")
        user["_id"] = str(user["_id"])
        user.pop("password_hash", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


# ----------------------------------------------------------------------------
# Models
# ----------------------------------------------------------------------------
class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class ContactCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    project_type: str = Field(..., min_length=1, max_length=120)
    message: str = Field(..., min_length=1, max_length=5000)
    honeypot: Optional[str] = ""  # spam trap


class ContactSubmission(BaseModel):
    model_config = ConfigDict(populate_by_name=True)
    id: Optional[PyObjectId] = Field(default=None, alias="_id")
    name: str
    email: str
    project_type: str
    message: str
    created_at: str
    email_sent: bool = False


class BlogPostBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    excerpt: str = Field(default="", max_length=500)
    content: str = Field(default="")
    cover_image: str = Field(default="")
    tags: List[str] = Field(default_factory=list)
    published: bool = True


class BlogPostCreate(BlogPostBase):
    pass


class BlogPostUpdate(BaseModel):
    title: Optional[str] = None
    excerpt: Optional[str] = None
    content: Optional[str] = None
    cover_image: Optional[str] = None
    tags: Optional[List[str]] = None
    published: Optional[bool] = None


class BlogPost(BlogPostBase):
    model_config = ConfigDict(populate_by_name=True)
    id: Optional[PyObjectId] = Field(default=None, alias="_id")
    slug: str
    read_minutes: int = 3
    created_at: str
    updated_at: str


# ----------------------------------------------------------------------------
# Utils
# ----------------------------------------------------------------------------
def slugify(title: str) -> str:
    s = re.sub(r"[^a-zA-Z0-9\s-]", "", title).strip().lower()
    s = re.sub(r"[\s-]+", "-", s)
    return s or "post"


def estimate_read_minutes(content: str) -> int:
    words = len(content.split())
    return max(1, round(words / 200))


def serialize(doc: dict) -> dict:
    doc = dict(doc)
    doc["_id"] = str(doc["_id"])
    return doc


# ----------------------------------------------------------------------------
# Routes: health
# ----------------------------------------------------------------------------
@api_router.get("/")
async def root():
    return {"message": "Deepak Bhavsar Portfolio API", "status": "ok"}


# ----------------------------------------------------------------------------
# Routes: auth
# ----------------------------------------------------------------------------
@api_router.post("/auth/login")
async def login(payload: LoginRequest):
    email = payload.email.lower().strip()
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token(str(user["_id"]), email)
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {"email": user["email"], "name": user.get("name", "Admin"), "role": user.get("role")},
    }


@api_router.get("/auth/me")
async def me(admin: dict = Depends(get_current_admin)):
    return {"email": admin["email"], "name": admin.get("name", "Admin"), "role": admin.get("role")}


# ----------------------------------------------------------------------------
# Routes: contact
# ----------------------------------------------------------------------------
def build_contact_email(sub: dict) -> str:
    return f"""
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto;">
      <table width="100%" style="border-collapse: collapse;">
        <tr><td style="padding: 16px 0; border-bottom: 2px solid #0047FF;">
          <h2 style="margin:0; color:#0A0A0A;">New Project Inquiry</h2>
        </td></tr>
        <tr><td style="padding: 12px 0;"><strong>Name:</strong> {sub['name']}</td></tr>
        <tr><td style="padding: 12px 0;"><strong>Email:</strong> {sub['email']}</td></tr>
        <tr><td style="padding: 12px 0;"><strong>Project type:</strong> {sub['project_type']}</td></tr>
        <tr><td style="padding: 12px 0;"><strong>Message:</strong><br/>{sub['message']}</td></tr>
        <tr><td style="padding: 16px 0; color:#52525B; font-size:12px;">Sent from deepakbhavsar.com contact form</td></tr>
      </table>
    </div>
    """


@api_router.post("/contact")
async def create_contact(payload: ContactCreate):
    # honeypot spam trap
    if payload.honeypot:
        return {"status": "success"}

    doc = {
        "name": payload.name.strip(),
        "email": payload.email.lower().strip(),
        "project_type": payload.project_type.strip(),
        "message": payload.message.strip(),
        "created_at": now_iso(),
        "email_sent": False,
    }
    result = await db.contacts.insert_one(doc)

    # Send notification email (non-blocking, best effort)
    email_sent = False
    if resend.api_key and CONTACT_NOTIFY_EMAIL:
        params = {
            "from": SENDER_EMAIL,
            "to": [CONTACT_NOTIFY_EMAIL],
            "reply_to": doc["email"],
            "subject": f"New inquiry from {doc['name']} — {doc['project_type']}",
            "html": build_contact_email(doc),
        }
        try:
            await asyncio.to_thread(resend.Emails.send, params)
            email_sent = True
            await db.contacts.update_one({"_id": result.inserted_id}, {"$set": {"email_sent": True}})
        except Exception as e:
            logger.error(f"Resend failed: {e}")

    return {"status": "success", "email_sent": email_sent}


@api_router.get("/contact/submissions")
async def list_contacts(admin: dict = Depends(get_current_admin)):
    docs = await db.contacts.find().sort("created_at", -1).to_list(500)
    return [serialize(d) for d in docs]


# ----------------------------------------------------------------------------
# Routes: blog (public)
# ----------------------------------------------------------------------------
@api_router.get("/blog/posts")
async def list_posts(tag: Optional[str] = None):
    query = {"published": True}
    if tag:
        query["tags"] = tag
    docs = await db.posts.find(query).sort("created_at", -1).to_list(200)
    return [serialize(d) for d in docs]


@api_router.get("/blog/tags")
async def list_tags():
    tags = await db.posts.distinct("tags", {"published": True})
    return sorted(tags)


@api_router.get("/blog/posts/{slug}")
async def get_post(slug: str):
    doc = await db.posts.find_one({"slug": slug, "published": True})
    if not doc:
        raise HTTPException(status_code=404, detail="Post not found")
    return serialize(doc)


# ----------------------------------------------------------------------------
# Routes: blog admin
# ----------------------------------------------------------------------------
@api_router.get("/blog/admin/posts")
async def admin_list_posts(admin: dict = Depends(get_current_admin)):
    docs = await db.posts.find().sort("created_at", -1).to_list(500)
    return [serialize(d) for d in docs]


async def _unique_slug(base: str, exclude_id: Optional[str] = None) -> str:
    slug = base
    i = 1
    while True:
        q = {"slug": slug}
        if exclude_id:
            q["_id"] = {"$ne": ObjectId(exclude_id)}
        existing = await db.posts.find_one(q)
        if not existing:
            return slug
        i += 1
        slug = f"{base}-{i}"


@api_router.post("/blog/posts")
async def create_post(payload: BlogPostCreate, admin: dict = Depends(get_current_admin)):
    slug = await _unique_slug(slugify(payload.title))
    ts = now_iso()
    doc = payload.model_dump()
    doc.update({
        "slug": slug,
        "read_minutes": estimate_read_minutes(payload.content),
        "created_at": ts,
        "updated_at": ts,
    })
    result = await db.posts.insert_one(doc)
    saved = await db.posts.find_one({"_id": result.inserted_id})
    return serialize(saved)


@api_router.put("/blog/posts/{post_id}")
async def update_post(post_id: str, payload: BlogPostUpdate, admin: dict = Depends(get_current_admin)):
    existing = await db.posts.find_one({"_id": ObjectId(post_id)})
    if not existing:
        raise HTTPException(status_code=404, detail="Post not found")
    updates = {k: v for k, v in payload.model_dump(exclude_none=True).items()}
    if "title" in updates and updates["title"] != existing["title"]:
        updates["slug"] = await _unique_slug(slugify(updates["title"]), exclude_id=post_id)
    if "content" in updates:
        updates["read_minutes"] = estimate_read_minutes(updates["content"])
    updates["updated_at"] = now_iso()
    await db.posts.update_one({"_id": ObjectId(post_id)}, {"$set": updates})
    saved = await db.posts.find_one({"_id": ObjectId(post_id)})
    return serialize(saved)


@api_router.delete("/blog/posts/{post_id}")
async def delete_post(post_id: str, admin: dict = Depends(get_current_admin)):
    result = await db.posts.delete_one({"_id": ObjectId(post_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Post not found")
    return {"status": "deleted"}


# ----------------------------------------------------------------------------
# Startup: seed admin, indexes, sample posts
# ----------------------------------------------------------------------------
SAMPLE_POSTS = [
    {
        "title": "Designing a BNPL Settlement Framework on Hyperledger Fabric",
        "excerpt": "How a permissioned blockchain cut reconciliation time by 90% across merchants, lenders and payment networks.",
        "tags": ["Blockchain", "Hyperledger Fabric", "Fintech"],
        "cover_image": "https://images.unsplash.com/photo-1686061593213-98dad7c599b9?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
        "content": "## The reconciliation problem\n\nBuy-Now-Pay-Later settlements involve merchants, lenders and payment networks each keeping their own ledger. Reconciliation was a multi-day, dispute-heavy process.\n\n## The approach\n\nWe modelled every settlement event as an immutable transaction on a permissioned Hyperledger Fabric network. Chaincode enforced settlement rules and each party ran an endorsing peer.\n\n```\nchannel: bnpl-settlement\nchaincode: settlementCC (Go)\nendorsement: merchant AND lender\n```\n\n## Impact\n\n- 90% reduction in settlement/reconciliation time\n- Single shared source of truth, near-zero disputes\n- Auditable trail for compliance\n",
    },
    {
        "title": "Building a Reliable NL-to-SQL Data Explorer with GPT-4",
        "excerpt": "A RAG + schema-grounding pipeline that improved natural-language query accuracy by 60%.",
        "tags": ["GenAI", "LLM", "RAG"],
        "cover_image": "https://images.unsplash.com/photo-1763718528755-4bca23f82ac3?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
        "content": "## Why NL-to-SQL is hard\n\nRaw LLM SQL generation hallucinates columns and joins. The fix is grounding the model in the real schema and validating before execution.\n\n## The pipeline\n\n1. Retrieve relevant tables/columns via embeddings\n2. Inject a compact schema + few-shot examples\n3. Generate SQL, run an `EXPLAIN` validation pass\n4. Self-correct on error\n\n## Result\n\nA 60% jump in query accuracy and a data explorer non-technical teams actually trust.\n",
    },
    {
        "title": "LLM Agents in Production: Lessons from LangGraph",
        "excerpt": "Practical patterns for building deterministic, debuggable agent systems that survive real traffic.",
        "tags": ["GenAI", "LLM", "Agents"],
        "cover_image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
        "content": "## Agents are state machines\n\nThe biggest mindset shift: treat agents as explicit graphs of state, not free-form chat loops. LangGraph makes transitions inspectable.\n\n## Patterns that worked\n\n- Bounded tool calls with hard stop conditions\n- Structured outputs validated with Pydantic\n- Human-in-the-loop checkpoints for high-risk actions\n\n## Takeaway\n\nDeterminism and observability beat cleverness every single time.\n",
    },
]


@app.on_event("startup")
async def on_startup():
    # indexes
    try:
        await db.users.create_index("email", unique=True)
        await db.posts.create_index("slug", unique=True)
    except Exception as e:
        logger.warning(f"index creation: {e}")

    # seed admin
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@example.com").lower()
    admin_password = os.environ.get("ADMIN_PASSWORD", "admin123")
    existing = await db.users.find_one({"email": admin_email})
    if existing is None:
        await db.users.insert_one({
            "email": admin_email,
            "password_hash": hash_password(admin_password),
            "name": "Deepak Bhavsar",
            "role": "admin",
            "created_at": now_iso(),
        })
        logger.info("Seeded admin user")
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one({"email": admin_email}, {"$set": {"password_hash": hash_password(admin_password)}})
        logger.info("Updated admin password")

    # seed sample posts if empty
    count = await db.posts.count_documents({})
    if count == 0:
        ts = now_iso()
        for p in SAMPLE_POSTS:
            doc = dict(p)
            doc.update({
                "slug": await _unique_slug(slugify(p["title"])),
                "published": True,
                "read_minutes": estimate_read_minutes(p["content"]),
                "created_at": ts,
                "updated_at": ts,
            })
            await db.posts.insert_one(doc)
        logger.info("Seeded sample blog posts")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()


app.include_router(api_router)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)
