import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Reveal, MaskLine } from "@/components/motion/Reveal";
import api from "@/lib/api";

export default function BlogList() {
  const [posts, setPosts] = useState([]);
  const [tags, setTags] = useState([]);
  const [activeTag, setActiveTag] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Blog — Deepak Bhavsar";
    window.scrollTo(0, 0);
    api.get("/blog/tags").then((r) => setTags(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    api
      .get("/blog/posts", { params: activeTag ? { tag: activeTag } : {} })
      .then((r) => setPosts(r.data))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, [activeTag]);

  return (
    <div className="bg-bone min-h-screen grain">
      <Navbar />
      <main className="max-w-[1400px] mx-auto px-6 md:px-10 pt-36 md:pt-44 pb-28">
        <div className="mb-14">
          <p className="font-mono-label text-xs uppercase tracking-widest text-cobalt mb-4">Writing</p>
          <h1 className="font-display font-extrabold tracking-tighter leading-[0.95] text-ink text-5xl sm:text-6xl lg:text-7xl">
            <MaskLine>Field notes on</MaskLine>
            <MaskLine delay={0.12}>Blockchain &amp; GenAI.</MaskLine>
          </h1>
        </div>

        {/* Tag filter */}
        <div className="flex flex-wrap gap-2 mb-14" data-testid="blog-tag-filter">
          <button
            onClick={() => setActiveTag(null)}
            data-testid="blog-tag-all"
            className={`font-mono-label text-xs uppercase tracking-widest px-4 py-2 rounded-full border transition-colors ${
              !activeTag ? "bg-ink text-bone border-ink" : "border-ink/15 text-ink-secondary hover:border-ink/40"
            }`}
          >
            All
          </button>
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTag(t)}
              data-testid={`blog-tag-${t}`}
              className={`font-mono-label text-xs uppercase tracking-widest px-4 py-2 rounded-full border transition-colors ${
                activeTag === t ? "bg-ink text-bone border-ink" : "border-ink/15 text-ink-secondary hover:border-ink/40"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="font-mono-label text-sm text-ink-tertiary" data-testid="blog-loading">Loading posts…</p>
        ) : posts.length === 0 ? (
          <p className="font-mono-label text-sm text-ink-tertiary" data-testid="blog-empty">No posts yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" data-testid="blog-grid">
            {posts.map((p, i) => (
              <Reveal key={p._id} delay={(i % 3) * 0.06}>
                <Link
                  to={`/blog/${p.slug}`}
                  data-testid={`blog-card-${p.slug}`}
                  className="group block h-full bg-bone border border-ink/10 rounded-2xl overflow-hidden hover:border-ink/40 transition-colors"
                >
                  {p.cover_image && (
                    <div className="aspect-[16/10] overflow-hidden">
                      <motion.img
                        src={p.cover_image}
                        alt={p.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                      />
                    </div>
                  )}
                  <div className="p-6 md:p-7">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {(p.tags || []).slice(0, 2).map((t) => (
                        <span key={t} className="font-mono-label text-[10px] uppercase tracking-widest text-cobalt border border-cobalt/30 px-2.5 py-1 rounded-full">
                          {t}
                        </span>
                      ))}
                    </div>
                    <h2 className="font-display font-bold text-xl md:text-2xl tracking-tight leading-tight text-ink mb-3 group-hover:text-cobalt transition-colors">
                      {p.title}
                    </h2>
                    <p className="text-sm text-ink-secondary leading-relaxed mb-5 line-clamp-3">{p.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono-label text-xs text-ink-tertiary">
                        <Clock size={13} /> {p.read_minutes} min read
                      </span>
                      <ArrowUpRight size={18} className="text-ink-tertiary group-hover:text-cobalt group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
