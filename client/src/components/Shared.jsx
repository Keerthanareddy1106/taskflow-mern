import React from 'react';

const statusClass = { 'Pending': 'pending', 'In Progress': 'inprogress', 'Completed': 'completed' };
const priorityClass = { 'Low': 'low', 'Medium': 'medium', 'High': 'high' };

export const StatusBadge = ({ status }) => (
  <span className={`badge badge-${statusClass[status] || 'pending'}`}>{status}</span>
);

export const PriorityBadge = ({ priority }) => (
  <span className={`badge badge-${priorityClass[priority] || 'medium'}`}>{priority}</span>
);

export const Spinner = () => (
  <div className="spinner-wrap"><div className="spinner" /></div>
);

export const EmptyState = ({ title = 'No tasks found', description = 'Create your first task to get started.' }) => (
  <div className="empty-state">
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M9 9h6M9 13h4" strokeLinecap="round" />
    </svg>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);
