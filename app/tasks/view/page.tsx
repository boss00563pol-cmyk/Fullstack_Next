"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const CATEGORY_OPTIONS = ["All", "Sport", "SUV", "Luxury", "Hypercar", "Classic", "Concept"];

interface Task {
  id: number;
  title: string;
  description?: string;
  imageUrl?: string | null;
  completed: boolean;
  category?: string | null;
}

export default function TaskViewerPage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>(CATEGORY_OPTIONS[0]);

  useEffect(() => {
    const load = async () => {
      const me = await fetch("/api/auth/me", { cache: "no-store", credentials: "include" });
      if (!me.ok) {
        router.push("/login");
        return;
      }
      const res = await fetch("/api/tasks", { cache: "no-store", credentials: "include" });
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      const data = await res.json();
      setTasks(data);
      setLoading(false);
    };
    load();
  }, [router]);

  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter(task => (task.category ?? "Uncategorized") === filter);

  return (
    <div className="dashboard-shell">
      <section className="panel">
        <div>
          <p className="eyebrow">Task Gallery</p>
          <h1>View-only collection</h1>
          <p className="muted">Browse every idea without editing from this space.</p>
        </div>
        <div className="filter-row">
          <label>
            Category
            <div className="select-wrap">
              <select value={filter} onChange={e => setFilter(e.target.value)}>
                {CATEGORY_OPTIONS.map(option => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </label>
        </div>
      </section>
      <section className="grid cards">
        {loading ? (
          <div className="card skeleton">Loading...</div>
        ) : filteredTasks.length === 0 ? (
          <div className="card empty">ยังไม่มีงานให้แสดง</div>
        ) : (
          filteredTasks.map(task => (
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
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

