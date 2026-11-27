import React, { useState, useEffect, useCallback, useRef } from 'react';
import Sidebar from '../components/Sidebar';
import TaskModal from '../components/TaskModal';
import ConfirmDialog from '../components/ConfirmDialog';
import { StatusBadge, PriorityBadge, Spinner, EmptyState } from '../components/Shared';
import { taskService } from '../services/taskflowService';
import toast from 'react-hot-toast';
import { Plus, Search, Pencil, Trash2, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 10, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ status: '', priority: '', sortBy: 'createdAt', order: 'desc' });
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const searchTimer = useRef(null);

  const fetchTasks = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 10, ...filters };
      if (search.trim()) params.search = search.trim();
      const res = await taskService.getTasks(params);
      setTasks(res.data.data.tasks);
      setPagination(res.data.data.pagination);
    } catch (err) {
      toast.error('Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  }, [search, filters]);

  useEffect(() => {
    setCurrentPage(1);
    fetchTasks(1);
  }, [filters]);

  // Debounce search
  useEffect(() => {
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      setCurrentPage(1);
      fetchTasks(1);
    }, 400);
    return () => clearTimeout(searchTimer.current);
  }, [search]);

  const handleFilterChange = (e) => {
    setFilters((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const openCreate = () => { setEditingTask(null); setModalOpen(true); };
  const openEdit = (task) => { setEditingTask(task); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditingTask(null); };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await taskService.deleteTask(deleteTarget._id);
      toast.success('Task deleted.');
      setDeleteTarget(null);
      fetchTasks(currentPage);
    } catch {
      toast.error('Failed to delete task.');
    } finally {
      setDeleting(false);
    }
  };

  const handlePageChange = (p) => {
    setCurrentPage(p);
    fetchTasks(p);
  };

  const formatDate = (d) => d ? new Date(d).toLocaleDateString() : '—';
  const isOverdue = (task) => task.dueDate && task.status !== 'Completed' && new Date(task.dueDate) < new Date();

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1>My Tasks</h1>
            <p>{pagination.total} task{pagination.total !== 1 ? 's' : ''} total</p>
          </div>
          <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> New Task</button>
        </div>

        {/* Controls */}
        <div className="task-controls">
          <div className="search-box">
            <Search size={15} className="search-icon" />
            <input
              type="text"
              placeholder="Search tasks…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="filter-select" name="status" value={filters.status} onChange={handleFilterChange}>
            <option value="">All Statuses</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
          <select className="filter-select" name="priority" value={filters.priority} onChange={handleFilterChange}>
            <option value="">All Priorities</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <select className="filter-select" name="sortBy" value={filters.sortBy} onChange={handleFilterChange}>
            <option value="createdAt">Sort: Date Created</option>
            <option value="dueDate">Sort: Due Date</option>
            <option value="title">Sort: Title</option>
          </select>
          <select className="filter-select" name="order" value={filters.order} onChange={handleFilterChange}>
            <option value="desc">Newest First</option>
            <option value="asc">Oldest First</option>
          </select>
        </div>

        {/* Task List */}
        {loading ? <Spinner /> : tasks.length === 0 ? (
          <EmptyState
            title={search || filters.status || filters.priority ? 'No tasks match your filters' : 'No tasks yet'}
            description={search || filters.status || filters.priority ? 'Try adjusting your search or filters.' : 'Click "New Task" to create your first task.'}
          />
        ) : (
          <div className="task-list">
            {tasks.map((task) => (
              <div key={task._id} className="task-item" style={isOverdue(task) ? { borderLeft: '3px solid var(--danger)' } : {}}>
                <div className="task-info">
                  <p className="task-title">{task.title}</p>
                  {task.description && (
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {task.description}
                    </p>
                  )}
                  <div className="task-meta">
                    <StatusBadge status={task.status} />
                    <PriorityBadge priority={task.priority} />
                    {task.dueDate && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: isOverdue(task) ? 'var(--danger)' : undefined }}>
                        <Calendar size={12} /> {formatDate(task.dueDate)}
                        {isOverdue(task) && ' (Overdue)'}
                      </span>
                    )}
                  </div>
                </div>
                <div className="task-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => openEdit(task)} title="Edit task">
                    <Pencil size={14} />
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => setDeleteTarget(task)} title="Delete task">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && pagination.totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 24, alignItems: 'center' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
              <ChevronLeft size={14} />
            </button>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              Page {currentPage} of {pagination.totalPages}
            </span>
            <button className="btn btn-secondary btn-sm" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === pagination.totalPages}>
              <ChevronRight size={14} />
            </button>
          </div>
        )}
      </main>

      {modalOpen && (
        <TaskModal task={editingTask} onClose={closeModal} onSaved={() => fetchTasks(currentPage)} />
      )}

      {deleteTarget && (
        <ConfirmDialog
          message={`Are you sure you want to delete "${deleteTarget.title}"? This action cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={deleting}
        />
      )}
    </div>
  );
};

export default Tasks;
