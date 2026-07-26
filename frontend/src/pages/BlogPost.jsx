import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MaskLine } from "@/components/motion/Reveal";
import api from "@/lib/api";
import { renderMarkdown } from "@/lib/markdown";

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    window.scrollTo(0, 0);
    setStatus("loading");
    api
      .get(`/blog/posts/${slug}`)
      .then((r) => {
        setPost(r.data);
        setStatus("done");
        document.title = `${r.data.title} — Deepak Bhavsar`;
        const meta = document.querySelector('meta[name="description"]');
        if (meta) meta.setAttribute("content", r.data.excerpt || "");
      })
      .catch(() => setStatus("notfound"));
  }, [slug]);

  if (status === "loading") {
    return (
      <div className="bg-bone min-h-screen">
        <Navbar />
        <div className="pt-44 text-center font-mono-label text-sm text-ink-tertiary" data-testid="post-loading">Loading…</div>
      </div>
    );
  }

  if (status === "notfound") {
    return (
      <div className="bg-bone min-h-screen">
        <Navbar />
        <div className="pt-44 text-center px-6" data-testid="post-notfound">
          <h1 className="font-display font-extrabold text-4xl text-ink mb-4">Post not found</h1>
          <button onClick={() => navigate("/blog")} className="text-cobalt font-medium link-sweep">← Back to blog</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-bone min-h-screen grain">
      <Navbar />
      <article className="max-w-3xl mx-auto px-6 md:px-10 pt-36 md:pt-44 pb-28" data-testid="blog-post-article">
        <Link to="/blog" data-testid="post-back-link" className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-widest text-ink-secondary hover:text-ink transition-colors mb-10">
          <ArrowLeft size={14} /> Back to blog
        </Link>

        <div className="flex flex-wrap gap-2 mb-6">
          {(post.tags || []).map((t) => (
            <span key={t} className="font-mono-label text-[10px] uppercase tracking-widest text-cobalt border border-cobalt/30 px-2.5 py-1 rounded-full">
              {t}
            </span>
          ))}
        </div>

        <h1 className="font-display font-extrabold tracking-tighter leading-[0.98] text-ink text-4xl sm:text-5xl mb-6">
          <MaskLine>{post.title}</MaskLine>
        </h1>

        <div className="flex items-center gap-4 text-ink-tertiary font-mono-label text-xs mb-10 pb-10 border-b border-ink/10">
          <span className="inline-flex items-center gap-1.5"><Clock size={13} /> {post.read_minutes} min read</span>
          <span>·</span>
          <span>{new Date(post.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
        </div>

        {post.cover_image && (
          <div className="rounded-2xl overflow-hidden border border-ink/10 mb-12">
            <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div
          className="prose-editorial"
          data-testid="blog-post-content"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
        />
      </article>
      <Footer />
    </div>
  );
}
