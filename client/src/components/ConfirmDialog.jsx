import React from 'react';

const ConfirmDialog = ({ message, onConfirm, onCancel, loading }) => (
  <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
    <div className="modal-box" style={{ maxWidth: 380 }}>
      <h2 className="modal-title">Confirm Delete</h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{message}</p>
      <div className="confirm-actions">
        <button className="btn btn-secondary" onClick={onCancel} disabled={loading}>Cancel</button>
        <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
          {loading ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </div>
  </div>
);

export default ConfirmDialog;
