import React, { useEffect, useState } from 'react';
import { taskService } from '../services/taskflowService';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { StatusBadge, PriorityBadge, Spinner, EmptyState } from '../components/Shared';
import { Plus, Calendar } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, tasksRes] = await Promise.all([
          taskService.getStats(),
          taskService.getTasks({ limit: 5, sortBy: 'createdAt', order: 'desc' }),
        ]);
        setStats(statsRes.data.data.stats);
        setRecentTasks(tasksRes.data.data.tasks);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content"><Spinner /></main>
    </div>
  );

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <div className="page-header">
          <h1>{greeting()}, {user?.name?.split(' ')[0]} 👋</h1>
          <p>Here's an overview of your tasks today.</p>
        </div>

        {/* Stats */}
        {stats && (
          <>
            <div className="stats-grid">
              {[
                { label: 'Total Tasks', value: stats.total, cls: 'total' },
                { label: 'Pending', value: stats.pending, cls: 'pending' },
                { label: 'In Progress', value: stats.inProgress, cls: 'inprogress' },
                { label: 'Completed', value: stats.completed, cls: 'completed' },
                { label: 'Overdue', value: stats.overdue, cls: 'overdue' },
              ].map(({ label, value, cls }) => (
                <div key={cls} className={`stat-card ${cls}`}>
                  <span className="label">{label}</span>
                  <span className="value">{value}</span>
                </div>
              ))}
            </div>

            <div className="progress-wrap">
              <div className="progress-label">
                <span>Completion Progress</span>
                <strong>{stats.completionPercentage}%</strong>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: `${stats.completionPercentage}%` }} />
              </div>
            </div>
          </>
        )}

        {/* Recent Tasks */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Recent Tasks</h2>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/tasks')}>
            <Plus size={14} /> View All
          </button>
        </div>

        {recentTasks.length === 0 ? (
          <EmptyState title="No tasks yet" description="Create your first task to start tracking your progress." />
        ) : (
          <div className="task-list">
            {recentTasks.map((task) => (
              <div key={task._id} className="task-item">
                <div className="task-info">
                  <p className="task-title">{task.title}</p>
                  <div className="task-meta">
                    <StatusBadge status={task.status} />
                    <PriorityBadge priority={task.priority} />
                    {task.dueDate && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Calendar size={12} />
                        {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginTop: 24 }}>
          <button className="btn btn-primary" onClick={() => navigate('/tasks')}>
            <Plus size={16} /> New Task
          </button>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
