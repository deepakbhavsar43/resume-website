"""Backend tests for Deepak Bhavsar Portfolio v2 API"""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    with open("/app/frontend/.env") as f:
        for line in f:
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().rstrip("/")

ADMIN_EMAIL = "deepakbhavsar43@gmail.com"
ADMIN_PASSWORD = "DeepakAdmin@2025"


@pytest.fixture(scope="session")
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def token(api):
    r = api.post(f"{BASE_URL}/api/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, r.text
    return r.json()["access_token"]


@pytest.fixture(scope="session")
def auth_headers(token):
    return {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}


# --- health ---
def test_health(api):
    r = api.get(f"{BASE_URL}/api/")
    assert r.status_code == 200
    assert r.json().get("status") == "ok"


# --- auth ---
def test_login_success(api):
    r = api.post(f"{BASE_URL}/api/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200
    d = r.json()
    assert "access_token" in d and d["user"]["role"] == "admin"
    assert d["user"]["email"] == ADMIN_EMAIL


def test_login_invalid(api):
    r = api.post(f"{BASE_URL}/api/auth/login", json={"email": ADMIN_EMAIL, "password": "wrong"})
    assert r.status_code == 401


def test_me(api, auth_headers):
    r = api.get(f"{BASE_URL}/api/auth/me", headers=auth_headers)
    assert r.status_code == 200
    assert r.json()["role"] == "admin"


def test_me_no_token(api):
    r = api.get(f"{BASE_URL}/api/auth/me")
    assert r.status_code == 401


# --- blog public ---
def test_list_posts(api):
    r = api.get(f"{BASE_URL}/api/blog/posts")
    assert r.status_code == 200
    posts = r.json()
    assert isinstance(posts, list) and len(posts) >= 3
    assert all("slug" in p and "title" in p for p in posts)


def test_list_tags(api):
    r = api.get(f"{BASE_URL}/api/blog/tags")
    assert r.status_code == 200
    tags = r.json()
    assert isinstance(tags, list) and len(tags) > 0


def test_get_post_by_slug(api):
    posts = api.get(f"{BASE_URL}/api/blog/posts").json()
    slug = posts[0]["slug"]
    r = api.get(f"{BASE_URL}/api/blog/posts/{slug}")
    assert r.status_code == 200
    assert r.json()["slug"] == slug


def test_get_post_unknown(api):
    r = api.get(f"{BASE_URL}/api/blog/posts/does-not-exist-xyz")
    assert r.status_code == 404


def test_tag_filter(api):
    tags = api.get(f"{BASE_URL}/api/blog/tags").json()
    if not tags:
        pytest.skip("no tags")
    tag = tags[0]
    r = api.get(f"{BASE_URL}/api/blog/posts", params={"tag": tag})
    assert r.status_code == 200
    for p in r.json():
        assert tag in p["tags"]


# --- blog admin ---
def test_admin_posts_requires_auth(api):
    r = api.get(f"{BASE_URL}/api/blog/admin/posts")
    assert r.status_code == 401


def test_admin_posts_list(api, auth_headers):
    r = api.get(f"{BASE_URL}/api/blog/admin/posts", headers=auth_headers)
    assert r.status_code == 200
    assert isinstance(r.json(), list)


def test_create_no_auth(api):
    r = api.post(f"{BASE_URL}/api/blog/posts", json={"title": "TEST_x"})
    assert r.status_code == 401


@pytest.fixture(scope="session")
def created_post(api, auth_headers):
    payload = {
        "title": "TEST_Regression Post 2026",
        "excerpt": "excerpt",
        "content": "Some body content " * 50,
        "tags": ["TESTTAG"],
        "published": True,
    }
    r = api.post(f"{BASE_URL}/api/blog/posts", json=payload, headers=auth_headers)
    assert r.status_code == 200, r.text
    post = r.json()
    assert "regression-post" in post["slug"]
    assert post["read_minutes"] >= 1
    yield post
    # cleanup
    api.delete(f"{BASE_URL}/api/blog/posts/{post['_id']}", headers=auth_headers)


def test_create_persists(api, auth_headers, created_post):
    slug = created_post["slug"]
    r = api.get(f"{BASE_URL}/api/blog/posts/{slug}")
    assert r.status_code == 200
    assert r.json()["title"] == created_post["title"]


def test_update_post(api, auth_headers, created_post):
    pid = created_post["_id"]
    r = api.put(f"{BASE_URL}/api/blog/posts/{pid}", json={"title": "TEST_Updated Title 2026"}, headers=auth_headers)
    assert r.status_code == 200
    assert r.json()["title"] == "TEST_Updated Title 2026"
    # slug regenerated
    new_slug = r.json()["slug"]
    g = api.get(f"{BASE_URL}/api/blog/posts/{new_slug}")
    assert g.status_code == 200


def test_delete_requires_auth(api, created_post):
    r = api.delete(f"{BASE_URL}/api/blog/posts/{created_post['_id']}")
    assert r.status_code == 401


def test_delete_flow(api, auth_headers):
    # create then delete
    r = api.post(f"{BASE_URL}/api/blog/posts",
                 json={"title": "TEST_ToDelete", "content": "x", "tags": [], "published": True},
                 headers=auth_headers)
    assert r.status_code == 200
    pid = r.json()["_id"]
    slug = r.json()["slug"]
    d = api.delete(f"{BASE_URL}/api/blog/posts/{pid}", headers=auth_headers)
    assert d.status_code == 200
    g = api.get(f"{BASE_URL}/api/blog/posts/{slug}")
    assert g.status_code == 404


# --- contact ---
def test_contact_submit(api):
    payload = {
        "name": "TEST User",
        "email": "test_contact@example.com",
        "project_type": "Blockchain",
        "message": "Hello, this is a test message.",
    }
    r = api.post(f"{BASE_URL}/api/contact", json=payload)
    assert r.status_code == 200
    d = r.json()
    assert d["status"] == "success"
    assert "email_sent" in d


def test_contact_honeypot(api):
    r = api.post(f"{BASE_URL}/api/contact", json={
        "name": "spam", "email": "s@s.com", "project_type": "x", "message": "y", "honeypot": "trap"
    })
    assert r.status_code == 200
    assert "email_sent" not in r.json()  # short-circuited


def test_contact_submissions_auth(api):
    r = api.get(f"{BASE_URL}/api/contact/submissions")
    assert r.status_code == 401


def test_contact_submissions_list(api, auth_headers):
    r = api.get(f"{BASE_URL}/api/contact/submissions", headers=auth_headers)
    assert r.status_code == 200
    assert isinstance(r.json(), list)
