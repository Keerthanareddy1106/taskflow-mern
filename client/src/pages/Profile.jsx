import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { userService } from '../services/taskflowService';
import { useAuth } from '../context/AuthContext';
import { Spinner } from '../components/Shared';
import toast from 'react-hot-toast';
import { User, Mail, Calendar, Pencil } from 'lucide-react';

const Profile = () => {
  const { user, updateUser, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    userService.getProfile()
      .then((res) => { setProfile(res.data.data.user); setName(res.data.data.user.name); })
      .catch(() => toast.error('Failed to load profile.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!name.trim()) { setNameError('Name is required'); return; }
    if (name.trim().length < 2) { setNameError('Name must be at least 2 characters'); return; }
    setSaving(true);
    try {
      const res = await userService.updateProfile({ name: name.trim() });
      const updated = res.data.data.user;
      setProfile((p) => ({ ...p, ...updated }));
      updateUser({ ...user, name: updated.name });
      toast.success('Profile updated!');
      setEditing(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="app-layout"><Sidebar /><main className="main-content"><Spinner /></main></div>
  );

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <div className="page-header">
          <h1>My Profile</h1>
          <p>Manage your account information</p>
        </div>

        <div className="card" style={{ maxWidth: 520 }}>
          {/* Avatar */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--primary)' }}>
                {profile?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>

          <div className="profile-info">
            <div className="profile-row">
              <User size={16} style={{ color: 'var(--text-muted)' }} />
              <span className="profile-row-label">Name</span>
              {editing ? (
                <div style={{ flex: 1 }}>
                  <input
                    className={`form-input ${nameError ? 'error' : ''}`}
                    value={name}
                    onChange={(e) => { setName(e.target.value); setNameError(''); }}
                    autoFocus
                  />
                  {nameError && <p className="form-error">{nameError}</p>}
                </div>
              ) : (
                <span className="profile-row-value">{profile?.name}</span>
              )}
            </div>
            <div className="profile-row">
              <Mail size={16} style={{ color: 'var(--text-muted)' }} />
              <span className="profile-row-label">Email</span>
              <span className="profile-row-value">{profile?.email}</span>
            </div>
            <div className="profile-row">
              <Calendar size={16} style={{ color: 'var(--text-muted)' }} />
              <span className="profile-row-label">Joined</span>
              <span className="profile-row-value">
                {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '—'}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            {editing ? (
              <>
                <button className="btn btn-secondary" onClick={() => { setEditing(false); setName(profile?.name || ''); setNameError(''); }} disabled={saving}>Cancel</button>
                <button className="btn btn-primary" onClick={handleSave} disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</button>
              </>
            ) : (
              <button className="btn btn-secondary" onClick={() => setEditing(true)}>
                <Pencil size={15} /> Edit Name
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
