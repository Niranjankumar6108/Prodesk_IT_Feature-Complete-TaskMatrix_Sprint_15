
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';
import TaskForm from '../components/TaskForm.jsx';

// Load Razorpay Checkout script
function loadRazorpayScript() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';

    script.onload = () => resolve(true);
    script.onerror = () => {
      reject(new Error('Razorpay Checkout could not be loaded.'));
    };

    document.body.appendChild(script);
  });
}

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setError('');

    try {
      const d = await api('/tasks');
      setTasks(d.tasks);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'Completed').length,
    progress: tasks.filter(t => t.status === 'In Progress').length,
    todo: tasks.filter(t => t.status === 'Todo').length
  }), [tasks]);

  const chart = useMemo(() => {
    const days = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);

      const key = d.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short'
      });

      days.push({
        day: key,
        completed: tasks.filter(
          t =>
            t.status === 'Completed' &&
            new Date(t.updatedAt || t.createdAt).toDateString() ===
              d.toDateString()
        ).length
      });
    }

    return days;
  }, [tasks]);

  async function save(payload) {
    setBusy(true);
    setError('');

    try {
      if (editing) {
        const d = await api(`/tasks/${editing._id}`, {
          method: 'PUT',
          body: JSON.stringify(payload)
        });

        setTasks(prev =>
          prev.map(t => t._id === editing._id ? d.task : t)
        );
      } else {
        const d = await api('/tasks', {
          method: 'POST',
          body: JSON.stringify(payload)
        });

        setTasks(prev => [d.task, ...prev]);
      }

      setEditing(null);
      setShowForm(false);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function removeTask(id) {
    if (!window.confirm('Permanently delete this task?')) return;

    const previous = tasks;
    setTasks(prev => prev.filter(t => t._id !== id));

    try {
      await api(`/tasks/${id}`, {
        method: 'DELETE'
      });
    } catch (e) {
      setTasks(previous);
      setError(`${e.message} — task restored.`);
    }
  }

  // Razorpay Test Checkout
  async function upgrade() {
    setError('');

    try {
      // Load Razorpay Checkout
      await loadRazorpayScript();

      // Create order from backend
      const order = await api('/razorpay/create-order', {
        method: 'POST',
        body: JSON.stringify({})
      });

      // Razorpay Checkout options
      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,

        name: 'TaskMatrix',
        description: 'TaskMatrix Pro - Test Plan',

        order_id: order.orderId,

        prefill: {
          name: user?.name || '',
          email: user?.email || ''
        },

        theme: {
          color: '#6558e8'
        },

        // Verify payment on backend
        handler: async function (response) {
          try {
            const result = await api('/razorpay/verify-payment', {
              method: 'POST',
              body: JSON.stringify(response)
            });

            if (result.verified) {
              window.alert(
                `Payment verified successfully!\nPayment ID: ${result.paymentId}`
              );
            } else {
              setError(
                `Payment is not captured. Status: ${result.paymentStatus}`
              );
            }
          } catch (error) {
            setError(error.message);
          }
        }
      };

      const checkout = new window.Razorpay(options);

      checkout.on('payment.failed', function (response) {
        setError(
          response.error?.description ||
          'Payment failed. Please try again.'
        );
      });

      checkout.open();

    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="side-brand">
          <span className="brand-mark small">TM</span>
          <b>TaskMatrix</b>
        </div>

        <div className="side-label">WORKSPACE</div>

        <a className="side-link active">▦　Overview</a>
        <a className="side-link" href="#tasks">☷　My Tasks</a>

        <div className="sidebar-bottom">
          <div className="avatar">
            {user?.name?.[0]?.toUpperCase()}
          </div>

          <div className="user-mini">
            <b>{user?.name}</b>
            <span>{user?.email}</span>
          </div>

          <button
            className="logout"
            onClick={logout}
            title="Logout"
          >
            ↗
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>

            <h1>
              Good to see you, {user?.name?.split(' ')[0]} 👋
            </h1>

            <p className="muted">
              Here’s what’s happening with your tasks today.
            </p>
          </div>

          <div className="top-actions">
            <button className="btn outline" onClick={upgrade}>
              Upgrade to Pro ↗
            </button>

            <button
              className="btn primary"
              onClick={() => {
                setEditing(null);
                setShowForm(true);
              }}
            >
              ＋ Add task
            </button>
          </div>
        </header>

        {error && (
          <div className="alert page-alert">
            {error}
          </div>
        )}

        <section className="stats-grid">
          <Stat
            label="Total tasks"
            value={stats.total}
            note="All your work"
          />

          <Stat
            label="Completed"
            value={stats.completed}
            note={`${stats.total ? Math.round(stats.completed / stats.total * 100) : 0}% completion rate`}
          />

          <Stat
            label="In progress"
            value={stats.progress}
            note="Currently active"
          />

          <Stat
            label="To do"
            value={stats.todo}
            note="Waiting to start"
          />
        </section>

        <section className="content-grid">
          <div className="panel chart-panel">
            <div className="panel-heading">
              <div>
                <h2>Task activity</h2>
                <p className="muted">
                  Completed tasks over the last 7 days
                </p>
              </div>

              <span className="tag">LAST 7 DAYS</span>
            </div>

            <div className="chart-area">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chart}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e9edf4"
                  />

                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#7b8496', fontSize: 12 }}
                  />

                  <YAxis
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#7b8496', fontSize: 12 }}
                  />

                  <Tooltip />

                  <Bar
                    dataKey="completed"
                    name="Completed"
                    fill="#6558e8"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="panel progress-panel">
            <h2>Progress overview</h2>
            <p className="muted">
              Your current task distribution
            </p>

            <div className="progress-number">
              {stats.total
                ? Math.round(stats.completed / stats.total * 100)
                : 0}
              <small>%</small>
            </div>

            <div className="progress-track">
              <span
                style={{
                  width: `${stats.total
                    ? stats.completed / stats.total * 100
                    : 0}%`
                }}
              />
            </div>

            <Legend
              color="#6558e8"
              label="Completed"
              value={stats.completed}
            />

            <Legend
              color="#f3ad45"
              label="In progress"
              value={stats.progress}
            />

            <Legend
              color="#aab2c1"
              label="To do"
              value={stats.todo}
            />
          </div>
        </section>

        <section className="panel tasks-panel" id="tasks">
          <div className="panel-heading">
            <div>
              <h2>Your tasks</h2>
              <p className="muted">
                Create, update and manage your work.
              </p>
            </div>

            <span className="tag">
              {tasks.length} ITEMS
            </span>
          </div>

          {loading ? (
            <p className="muted">Loading your tasks...</p>
          ) : tasks.length === 0 ? (
            <div className="empty">
              <div>☷</div>
              <h3>No tasks yet</h3>
              <p className="muted">
                Create your first task to get started.
              </p>

              <button
                className="btn primary"
                onClick={() => setShowForm(true)}
              >
                ＋ Add your first task
              </button>
            </div>
          ) : (
            <div className="task-list">
              {tasks.map(task => (
                <article className="task-row" key={task._id}>
                  <div
                    className={`task-check ${
                      task.status === 'Completed' ? 'checked' : ''
                    }`}
                  >
                    {task.status === 'Completed' ? '✓' : ''}
                  </div>

                  <div className="task-info">
                    <b>{task.title}</b>

                    <p>
                      {task.description || 'No description'}
                      {task.dueDate
                        ? ` · Due ${new Date(task.dueDate).toLocaleDateString()}`
                        : ''}
                    </p>
                  </div>

                  <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>

                  <span
                    className={`status ${
                      task.status === 'Completed'
                        ? 'done'
                        : task.status === 'In Progress'
                          ? 'doing'
                          : 'todo'
                    }`}
                  >
                    {task.status}
                  </span>

                  <div className="task-actions">
                    <button
                      onClick={() => {
                        setEditing(task);
                        setShowForm(true);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="delete"
                      onClick={() => removeTask(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer>
          TaskMatrix · Sprint 15 Feature Complete
          <span>Secure workspace · Data belongs to you</span>
        </footer>
      </main>

      {showForm && (
        <div
          className="modal-backdrop"
          onMouseDown={e => {
            if (e.target === e.currentTarget) {
              setShowForm(false);
              setEditing(null);
            }
          }}
        >
          <section className="modal">
            <div className="modal-heading">
              <div>
                <h2>{editing ? 'Edit task' : 'Create a task'}</h2>
                <p className="muted">
                  Your changes are saved to MongoDB.
                </p>
              </div>

              <button
                className="close"
                onClick={() => {
                  setShowForm(false);
                  setEditing(null);
                }}
              >
                ×
              </button>
            </div>

            <TaskForm
              initial={editing}
              onSave={save}
              onCancel={() => {
                setShowForm(false);
                setEditing(null);
              }}
              busy={busy}
            />
          </section>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, note }) {
  return (
    <div className="stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}

function Legend({ color, label, value }) {
  return (
    <div className="legend">
      <span>
        <i style={{ background: color }} />
        {label}
      </span>
      <b>{value}</b>
    </div>
  );
}
