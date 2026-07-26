import { useEffect, useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, LogOut, ExternalLink, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import api, { formatApiErrorDetail } from "@/lib/api";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const EMPTY_POST = { title: "", excerpt: "", content: "", cover_image: "", tags: "", published: true };

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState(null); // post id or null (new)
  const [form, setForm] = useState(EMPTY_POST);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [p, c] = await Promise.all([
        api.get("/blog/admin/posts"),
        api.get("/contact/submissions"),
      ]);
      setPosts(p.data);
      setContacts(c.data);
    } catch {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const openNew = () => {
    setEditing(null);
    setForm(EMPTY_POST);
    setEditorOpen(true);
  };

  const openEdit = (p) => {
    setEditing(p._id);
    setForm({
      title: p.title, excerpt: p.excerpt, content: p.content,
      cover_image: p.cover_image, tags: (p.tags || []).join(", "), published: p.published,
    });
    setEditorOpen(true);
  };

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { toast.error("Title is required"); return; }
    setSaving(true);
    const payload = {
      title: form.title, excerpt: form.excerpt, content: form.content,
      cover_image: form.cover_image, published: form.published,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };
    try {
      if (editing) await api.put(`/blog/posts/${editing}`, payload);
      else await api.post("/blog/posts", payload);
      toast.success(editing ? "Post updated" : "Post created");
      setEditorOpen(false);
      loadData();
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const doDelete = async () => {
    try {
      await api.delete(`/blog/posts/${deleteId}`);
      toast.success("Post deleted");
      setDeleteId(null);
      loadData();
    } catch {
      toast.error("Delete failed");
    }
  };

  const handleLogout = () => { logout(); navigate("/admin"); };

  return (
    <div className="min-h-screen bg-surface">
      {/* Top bar */}
      <header className="bg-bone border-b border-ink/10 sticky top-0 z-40">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-display text-xl font-extrabold tracking-tighter">DB<span className="text-cobalt">.</span></span>
            <span className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/" target="_blank" className="inline-flex items-center gap-1.5 font-mono-label text-xs text-ink-secondary hover:text-ink transition-colors" data-testid="admin-view-site">
              View site <ExternalLink size={13} />
            </Link>
            <button onClick={handleLogout} data-testid="admin-logout-btn" className="inline-flex items-center gap-1.5 font-mono-label text-xs text-ink-secondary hover:text-ink transition-colors">
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display font-extrabold tracking-tighter text-3xl md:text-4xl text-ink">Dashboard</h1>
            <p className="text-ink-secondary mt-1">Welcome back, {user?.name || "Admin"}.</p>
          </div>
          <button onClick={openNew} data-testid="admin-new-post-btn"
            className="inline-flex items-center gap-2 bg-cobalt text-white px-5 py-3 rounded-full font-medium transition-transform hover:scale-[0.97]">
            <Plus size={18} /> New Post
          </button>
        </div>

        <Tabs defaultValue="posts">
          <TabsList className="mb-6">
            <TabsTrigger value="posts" data-testid="tab-posts">Posts ({posts.length})</TabsTrigger>
            <TabsTrigger value="inbox" data-testid="tab-inbox">Inbox ({contacts.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="posts">
            {loading ? (
              <div className="py-20 text-center"><Loader2 className="animate-spin text-cobalt mx-auto" /></div>
            ) : posts.length === 0 ? (
              <p className="text-ink-tertiary font-mono-label text-sm py-10">No posts yet. Create your first one.</p>
            ) : (
              <div className="space-y-3" data-testid="admin-posts-list">
                {posts.map((p) => (
                  <div key={p._id} data-testid={`admin-post-${p.slug}`}
                    className="bg-bone border border-ink/10 rounded-xl p-5 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-display font-bold text-lg text-ink truncate">{p.title}</h3>
                        <span className={`font-mono-label text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full ${p.published ? "bg-emerald-100 text-emerald-700" : "bg-surface-raised text-ink-tertiary"}`}>
                          {p.published ? "Published" : "Draft"}
                        </span>
                      </div>
                      <p className="text-sm text-ink-secondary truncate">{p.excerpt}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => openEdit(p)} data-testid={`edit-post-${p.slug}`}
                        className="p-2.5 rounded-lg border border-ink/10 hover:border-ink/40 transition-colors" aria-label="Edit">
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => setDeleteId(p._id)} data-testid={`delete-post-${p.slug}`}
                        className="p-2.5 rounded-lg border border-ink/10 hover:border-red-400 hover:text-red-600 transition-colors" aria-label="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="inbox">
            {contacts.length === 0 ? (
              <p className="text-ink-tertiary font-mono-label text-sm py-10">No submissions yet.</p>
            ) : (
              <div className="space-y-3" data-testid="admin-inbox-list">
                {contacts.map((c) => (
                  <div key={c._id} data-testid={`inbox-item-${c._id}`} className="bg-bone border border-ink/10 rounded-xl p-5">
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <div className="flex items-center gap-3">
                        <h3 className="font-display font-bold text-ink">{c.name}</h3>
                        <span className="font-mono-label text-xs text-cobalt border border-cobalt/30 px-2 py-0.5 rounded-full">{c.project_type}</span>
                      </div>
                      <span className="font-mono-label text-[11px] text-ink-tertiary">{new Date(c.created_at).toLocaleDateString()}</span>
                    </div>
                    <a href={`mailto:${c.email}`} className="font-mono-label text-xs text-ink-secondary hover:text-ink">{c.email}</a>
                    <p className="text-ink-secondary mt-2 leading-relaxed">{c.message}</p>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Editor dialog */}
      <Dialog open={editorOpen} onOpenChange={setEditorOpen}>
        <DialogContent className="max-w-2xl w-[95vw] max-h-[90vh] overflow-y-auto bg-bone" data-testid="post-editor-dialog">
          <DialogHeader>
            <DialogTitle className="font-display font-extrabold tracking-tighter text-2xl">
              {editing ? "Edit Post" : "New Post"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={save} className="space-y-4">
            <div>
              <Label className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">Title</Label>
              <Input data-testid="editor-title" value={form.title} onChange={(e) => set("title", e.target.value)}
                className="mt-1.5 h-11 rounded-xl border-ink/15 focus-visible:ring-cobalt" />
            </div>
            <div>
              <Label className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">Excerpt</Label>
              <Textarea data-testid="editor-excerpt" value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)}
                rows={2} className="mt-1.5 rounded-xl border-ink/15 focus-visible:ring-cobalt resize-none" />
            </div>
            <div>
              <Label className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">Cover Image URL</Label>
              <Input data-testid="editor-cover" value={form.cover_image} onChange={(e) => set("cover_image", e.target.value)}
                className="mt-1.5 h-11 rounded-xl border-ink/15 focus-visible:ring-cobalt" />
            </div>
            <div>
              <Label className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">Tags (comma separated)</Label>
              <Input data-testid="editor-tags" value={form.tags} onChange={(e) => set("tags", e.target.value)}
                placeholder="Blockchain, GenAI" className="mt-1.5 h-11 rounded-xl border-ink/15 focus-visible:ring-cobalt" />
            </div>
            <div>
              <Label className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">Content (Markdown)</Label>
              <Textarea data-testid="editor-content" value={form.content} onChange={(e) => set("content", e.target.value)}
                rows={10} className="mt-1.5 rounded-xl border-ink/15 focus-visible:ring-cobalt font-mono text-sm" />
            </div>
            <div className="flex items-center gap-3">
              <Switch checked={form.published} onCheckedChange={(v) => set("published", v)} data-testid="editor-published" />
              <Label className="text-ink-secondary">Published</Label>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setEditorOpen(false)}
                className="px-5 py-3 rounded-full border border-ink/15 font-medium hover:border-ink/40 transition-colors">
                Cancel
              </button>
              <button type="submit" disabled={saving} data-testid="editor-save-btn"
                className="inline-flex items-center gap-2 bg-cobalt text-white px-6 py-3 rounded-full font-medium transition-transform hover:scale-[0.97] disabled:opacity-60">
                {saving && <Loader2 size={16} className="animate-spin" />}
                {saving ? "Saving…" : "Save Post"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete confirm */}
      <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <AlertDialogContent data-testid="delete-confirm-dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this post?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={doDelete} data-testid="confirm-delete-btn" className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
