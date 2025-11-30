"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const CATEGORY_OPTIONS = ["Sport", "SUV", "Luxury", "Hypercar", "Classic", "Concept"];

interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  imageUrl?: string | null;
  category?: string | null;
  userId: number;
}

interface SessionUser {
  id: number;
  name: string;
  email: string;
}

export default function TasksPage() {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState<string>(CATEGORY_OPTIONS[0]);
  const [error, setError] = useState("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editImageUrl, setEditImageUrl] = useState("");
  const [editCategory, setEditCategory] = useState<string>(CATEGORY_OPTIONS[0]);

  useEffect(() => {
    const verifySession = async () => {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store", credentials: "include" });
        if (!res.ok) {
          router.push("/login");
          return;
        }
        const data: SessionUser = await res.json();
        setUser(data);
      } finally {
        setCheckingSession(false);
      }
    };
    verifySession();
  }, [router]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/tasks", { cache: "no-store", credentials: "include" });
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      if (!res.ok) {
        setError("Failed to load tasks");
        return;
      }
      const data: Task[] = await res.json();
      setTasks(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchTasks();
  }, [user]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, imageUrl, category }),
      credentials: "include",
    });
    if (!res.ok) return setError("Create task failed");
    setTitle(""); setDescription(""); setImageUrl(""); setCategory(CATEGORY_OPTIONS[0]);
    fetchTasks();
  };
  const handleDelete = async (id: number) => {
    if (!confirm("Delete task?")) return;
    const res = await fetch("/api/tasks", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      credentials: "include",
    });
    if (!res.ok) return setError("Delete failed");
    fetchTasks();
  };

  const startEditing = (task: Task) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditDescription(task.description ?? "");
    setEditImageUrl(task.imageUrl ?? "");
    setEditCategory(task.category ?? CATEGORY_OPTIONS[0]);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTask) return;
    setError("");
    const res = await fetch("/api/tasks", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingTask.id,
        title: editTitle,
        description: editDescription,
        imageUrl: editImageUrl,
        category: editCategory,
      }),
      credentials: "include",
    });
    if (!res.ok) return setError("Update task failed");
    setEditingTask(null);
    setEditTitle("");
    setEditDescription("");
    setEditImageUrl("");
    setEditCategory(CATEGORY_OPTIONS[0]);
    fetchTasks();
  };

  const cancelEditing = () => {
    setEditingTask(null);
    setEditTitle("");
    setEditDescription("");
    setEditImageUrl("");
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    router.push("/login");
  };

  if (checkingSession) return <div style={{ margin: 40 }}>Loading...</div>;
  if (!user) return null;

  return (
    <div className="dashboard-shell">
      <section className="panel">
        <header>
          <div>
            <p className="eyebrow">Task Garage</p>
            <h1>Design your next drive</h1>
          </div>
          <button className="ghost" onClick={handleLogout}>
            Logout
          </button>
        </header>
        <form className="stack grid" onSubmit={handleAdd}>
          <label>
            Title
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Taycan launch plan"
              required
            />
          </label>
          <label>
            Description
            <input
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Short summary"
            />
          </label>
          <label>
            Image URL
            <input
              value={imageUrl}
              onChange={e => setImageUrl(e.target.value)}
              placeholder="https://..."
            />
          </label>
          <label>
            Category
            <div className="select-wrap">
              <select value={category} onChange={e => setCategory(e.target.value)}>
                {CATEGORY_OPTIONS.map(option => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </label>
          <button className="primary full" type="submit">Add Task</button>
        </form>
        {error && <div className="error">{error}</div>}
      </section>
      {editingTask && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <header>
              <div>
                <p className="eyebrow">Editing Task</p>
                <h1>{editingTask.title}</h1>
              </div>
              <button className="ghost" onClick={cancelEditing}>
                Close
              </button>
            </header>
            <form className="stack" onSubmit={handleUpdate}>
              <label>
                Title
                <input
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  required
                />
              </label>
              <label>
                Description
                <input
                  value={editDescription}
                  onChange={e => setEditDescription(e.target.value)}
                  placeholder="Short summary"
                />
              </label>
              <label>
                Image URL
                <input
                  value={editImageUrl}
                  onChange={e => setEditImageUrl(e.target.value)}
                  placeholder="https://..."
                />
              </label>
            <label>
              Category
              <div className="select-wrap">
                <select value={editCategory} onChange={e => setEditCategory(e.target.value)}>
                  {CATEGORY_OPTIONS.map(option => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </label>
              <button className="primary full" type="submit">
                Save changes
              </button>
            </form>
          </div>
        </div>
      )}
      <section className="grid cards">
        {loading ? (
          <div className="card skeleton">Loading...</div>
        ) : tasks.length === 0 ? (
          <div className="card empty">ยังไม่มีงาน เริ่มสร้างรายการแรกของคุณ</div>
        ) : (
          tasks.map(task => (
            <article key={task.id} className="card">
              {task.imageUrl && (
                <div className="card-media">
                  <img src={task.imageUrl} alt={task.title} />
                </div>
              )}
              <div className="card-body">
                <p className="eyebrow">
                  {task.category ?? "Uncategorized"} · {task.completed ? "Completed" : "In Progress"}
                </p>
                <h3>{task.title}</h3>
                <p className="muted">{task.description || "No description"}</p>
                <div className="card-actions">
                  <button className="ghost" onClick={() => startEditing(task)} style={{ marginRight: 8 }}>
                    Edit
                  </button>
                  <button className="ghost" onClick={() => handleDelete(task.id)}>Delete</button>
                </div>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
