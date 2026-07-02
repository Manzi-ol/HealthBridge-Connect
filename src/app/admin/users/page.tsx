'use client';

import { useState } from 'react';
import {
  Users,
  Edit3,
  ShieldOff,
  ShieldCheck,
  Search,
  UserPlus,
  Filter,
  Trash2,
  X,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface User {
  id: number;
  name: string;
  role: string;
  status: string;
  district: string;
  joined: string;
  email: string;
  phone: string;
}

const DISTRICTS = ['Kigali', 'Musanze', 'Huye', 'Rubavu', 'Nyagatare', 'Muhanga', 'Rusizi', 'Rwamagana', 'Kamonyi', 'Bugesera'];
const ROLES = ['Doctor', 'Patient', 'CHW'];

const initialUsers: User[] = [
  { id: 1, name: 'Mugabo Eric', role: 'Doctor', status: 'Active', district: 'Kigali', joined: '2025-03-15', email: 'mugabo@hbc.rw', phone: '+250 788 000 001' },
  { id: 2, name: 'Uwase Diane', role: 'Patient', status: 'Active', district: 'Musanze', joined: '2025-06-20', email: 'uwase@gmail.com', phone: '+250 788 000 002' },
  { id: 3, name: 'Niyonzima Clement', role: 'CHW', status: 'Active', district: 'Huye', joined: '2025-01-10', email: 'niyonzima@hbc.rw', phone: '+250 788 000 003' },
  { id: 4, name: 'Mukamana Aline', role: 'Patient', status: 'Inactive', district: 'Rubavu', joined: '2025-04-08', email: 'mukamana@gmail.com', phone: '+250 788 000 004' },
  { id: 5, name: 'Habimana Patrick', role: 'Doctor', status: 'Active', district: 'Nyagatare', joined: '2024-11-22', email: 'habimana@hbc.rw', phone: '+250 788 000 005' },
  { id: 6, name: 'Ingabire Claire', role: 'Patient', status: 'Active', district: 'Kigali', joined: '2026-01-05', email: 'ingabire@gmail.com', phone: '+250 788 000 006' },
  { id: 7, name: 'Ndayisaba Jean', role: 'CHW', status: 'Active', district: 'Muhanga', joined: '2025-08-14', email: 'ndayisaba@hbc.rw', phone: '+250 788 000 007' },
  { id: 8, name: 'Mukagatare Rose', role: 'Patient', status: 'Inactive', district: 'Rusizi', joined: '2025-05-30', email: 'mukagatare@gmail.com', phone: '+250 788 000 008' },
  { id: 9, name: 'Iradukunda Faustin', role: 'Doctor', status: 'Active', district: 'Kigali', joined: '2026-06-28', email: 'iradukunda@hbc.rw', phone: '+250 788 000 009' },
  { id: 10, name: 'Mutesi Angelique', role: 'CHW', status: 'Active', district: 'Rwamagana', joined: '2026-06-30', email: 'mutesi@hbc.rw', phone: '+250 788 000 010' },
];

const roleColor: Record<string, string> = {
  Doctor: 'bg-blue-100 text-blue-800',
  Patient: 'bg-teal-100 text-teal-800',
  CHW: 'bg-purple-100 text-purple-800',
};

const statusColor: Record<string, string> = {
  Active: 'bg-green-100 text-green-800',
  Inactive: 'bg-gray-100 text-gray-600',
  Suspended: 'bg-red-100 text-red-800',
};

const emptyForm = { name: '', email: '', phone: '', role: 'Patient', district: 'Kigali' };

export default function UserManagementPage() {
  const { t } = useLanguage();
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<User | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [editData, setEditData] = useState<User | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.district.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const roleCounts = {
    All: users.length,
    Doctor: users.filter((u) => u.role === 'Doctor').length,
    Patient: users.filter((u) => u.role === 'Patient').length,
    CHW: users.filter((u) => u.role === 'CHW').length,
  };

  const handleAddUser = () => {
    if (!formData.name || !formData.email || !formData.phone) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }
    const newUser: User = {
      id: Math.max(...users.map((u) => u.id), 0) + 1,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      role: formData.role,
      district: formData.district,
      status: 'Active',
      joined: new Date().toISOString().split('T')[0],
    };
    setUsers([newUser, ...users]);
    setFormData(emptyForm);
    setShowAddModal(false);
    showToast(`${newUser.name} has been added as ${newUser.role}.`);
  };

  const handleEditUser = () => {
    if (!editData) return;
    if (!editData.name || !editData.email || !editData.phone) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }
    setUsers(users.map((u) => (u.id === editData.id ? editData : u)));
    setShowEditModal(false);
    setSelectedUser(null);
    setEditData(null);
    showToast(`${editData.name}'s profile has been updated.`);
  };

  const handleToggleStatus = (user: User) => {
    const newStatus = user.status === 'Active' ? 'Suspended' : 'Active';
    setUsers(users.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u)));
    setSelectedUser(null);
    showToast(`${user.name} has been ${newStatus === 'Active' ? 'activated' : 'suspended'}.`);
  };

  const handleDeleteUser = (user: User) => {
    setUsers(users.filter((u) => u.id !== user.id));
    setShowDeleteConfirm(null);
    setSelectedUser(null);
    showToast(`${user.name} has been removed.`);
  };

  const openEditModal = (user: User) => {
    setEditData({ ...user });
    setShowEditModal(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Toast notification */}
        {toast && (
          <div className={`fixed top-6 right-6 z-[100] flex items-center gap-3 rounded-lg px-5 py-3 shadow-lg text-sm font-medium transition-all ${
            toast.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
          }`}>
            <CheckCircle2 className="h-4 w-4" />
            {toast.message}
            <button onClick={() => setToast(null)} className="ml-2 opacity-70 hover:opacity-100"><X className="h-4 w-4" /></button>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0F172A] flex items-center gap-2">
              <Users className="h-6 w-6 text-[#0891B2]" />
              {t('userManagement')}
            </h1>
            <p className="mt-1 text-sm text-gray-500">Manage all platform users, doctors, and community health workers.</p>
          </div>
          <button
            onClick={() => { setFormData(emptyForm); setShowAddModal(true); }}
            className="flex items-center gap-2 rounded-lg bg-[#0891B2] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0891B2]/90 transition-colors"
          >
            <UserPlus className="h-4 w-4" />
            Add User
          </button>
        </div>

        {/* Role filter tabs */}
        <div className="flex gap-2 flex-wrap">
          {Object.entries(roleCounts).map(([role, count]) => (
            <button
              key={role}
              onClick={() => setRoleFilter(role)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                roleFilter === role ? 'bg-[#0891B2] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {role} ({count})
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, or district..."
            className="w-full rounded-lg border border-gray-200 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50"
          />
        </div>

        {/* User table */}
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
          {/* Mobile cards */}
          <div className="block md:hidden divide-y divide-gray-100">
            {filteredUsers.map((u) => (
              <div key={u.id} className="px-4 py-4 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="cursor-pointer flex-1" onClick={() => setSelectedUser(u)}>
                    <p className="font-medium text-[#0F172A]">{u.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{u.email}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${roleColor[u.role]}`}>{u.role}</span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor[u.status] || 'bg-gray-100 text-gray-600'}`}>{u.status}</span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEditModal(u)} className="rounded-lg p-2 text-gray-400 hover:text-[#0891B2] hover:bg-teal-50 transition-colors" title="Edit">
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button onClick={() => handleToggleStatus(u)} className="rounded-lg p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 transition-colors" title={u.status === 'Active' ? 'Suspend' : 'Activate'}>
                      {u.status === 'Active' ? <ShieldOff className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                    </button>
                    <button onClick={() => setShowDeleteConfirm(u)} className="rounded-lg p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors" title="Delete">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-gray-500 border-b border-gray-100 bg-gray-50/50">
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Email</th>
                  <th className="px-6 py-3 font-medium">Phone</th>
                  <th className="px-6 py-3 font-medium">Role</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">District</th>
                  <th className="px-6 py-3 font-medium">Joined</th>
                  <th className="px-6 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-[#0F172A] whitespace-nowrap cursor-pointer hover:text-[#0891B2]" onClick={() => setSelectedUser(u)}>{u.name}</td>
                    <td className="px-6 py-4 text-gray-600">{u.email}</td>
                    <td className="px-6 py-4 text-gray-600">{u.phone}</td>
                    <td className="px-6 py-4"><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${roleColor[u.role]}`}>{u.role}</span></td>
                    <td className="px-6 py-4"><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColor[u.status] || 'bg-gray-100 text-gray-600'}`}>{u.status}</span></td>
                    <td className="px-6 py-4 text-gray-600">{u.district}</td>
                    <td className="px-6 py-4 text-gray-500">{u.joined}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1">
                        <button onClick={() => openEditModal(u)} className="rounded-lg p-2 text-gray-400 hover:text-[#0891B2] hover:bg-teal-50 transition-colors" title="Edit">
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button onClick={() => handleToggleStatus(u)} className="rounded-lg p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 transition-colors" title={u.status === 'Active' ? 'Suspend' : 'Activate'}>
                          {u.status === 'Active' ? <ShieldOff className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                        </button>
                        <button onClick={() => setShowDeleteConfirm(u)} className="rounded-lg p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors" title="Delete">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="px-6 py-12 text-center text-gray-400">
              <Filter className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>No users match your search.</p>
            </div>
          )}
        </div>

        {/* ---------- ADD USER MODAL ---------- */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setShowAddModal(false)}>
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
                  <UserPlus className="h-5 w-5 text-[#0891B2]" />
                  Add New User
                </h3>
                <button onClick={() => setShowAddModal(false)} className="rounded-lg p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100"><X className="h-5 w-5" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. Mugisha James" className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="user@example.com" className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                    <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+250 78x xxx xxx" className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role *</label>
                    <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50 bg-white">
                      {ROLES.map((r) => (<option key={r} value={r}>{r}</option>))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">District *</label>
                    <select value={formData.district} onChange={(e) => setFormData({ ...formData, district: e.target.value })} className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50 bg-white">
                      {DISTRICTS.map((d) => (<option key={d} value={d}>{d}</option>))}
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowAddModal(false)} className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
                <button onClick={handleAddUser} className="flex-1 rounded-lg bg-[#0891B2] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0891B2]/90">Add User</button>
              </div>
            </div>
          </div>
        )}

        {/* ---------- EDIT USER MODAL ---------- */}
        {showEditModal && editData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => { setShowEditModal(false); setEditData(null); }}>
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
                  <Edit3 className="h-5 w-5 text-[#0891B2]" />
                  Edit User
                </h3>
                <button onClick={() => { setShowEditModal(false); setEditData(null); }} className="rounded-lg p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100"><X className="h-5 w-5" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input type="text" value={editData.name} onChange={(e) => setEditData({ ...editData, name: e.target.value })} className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input type="email" value={editData.email} onChange={(e) => setEditData({ ...editData, email: e.target.value })} className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                    <input type="tel" value={editData.phone} onChange={(e) => setEditData({ ...editData, phone: e.target.value })} className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <select value={editData.role} onChange={(e) => setEditData({ ...editData, role: e.target.value })} className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50 bg-white">
                      {ROLES.map((r) => (<option key={r} value={r}>{r}</option>))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
                    <select value={editData.district} onChange={(e) => setEditData({ ...editData, district: e.target.value })} className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50 bg-white">
                      {DISTRICTS.map((d) => (<option key={d} value={d}>{d}</option>))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select value={editData.status} onChange={(e) => setEditData({ ...editData, status: e.target.value })} className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50 bg-white">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => { setShowEditModal(false); setEditData(null); }} className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
                <button onClick={handleEditUser} className="flex-1 rounded-lg bg-[#0891B2] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0891B2]/90">Save Changes</button>
              </div>
            </div>
          </div>
        )}

        {/* ---------- VIEW USER MODAL ---------- */}
        {selectedUser && !showEditModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setSelectedUser(null)}>
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full bg-[#0891B2] flex items-center justify-center text-white text-lg font-bold">
                    {selectedUser.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0F172A]">{selectedUser.name}</h3>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${roleColor[selectedUser.role]}`}>{selectedUser.role}</span>
                  </div>
                </div>
                <button onClick={() => setSelectedUser(null)} className="rounded-lg p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100"><X className="h-5 w-5" /></button>
              </div>
              <div className="space-y-3 text-sm border-t border-gray-100 pt-4">
                <div className="flex justify-between"><span className="text-gray-500">Email</span><span className="text-[#0F172A]">{selectedUser.email}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Phone</span><span className="text-[#0F172A]">{selectedUser.phone}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">District</span><span className="text-[#0F172A]">{selectedUser.district}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Status</span><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColor[selectedUser.status] || 'bg-gray-100 text-gray-600'}`}>{selectedUser.status}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Joined</span><span className="text-[#0F172A]">{selectedUser.joined}</span></div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => openEditModal(selectedUser)} className="flex-1 rounded-lg bg-[#0891B2] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0891B2]/90 flex items-center justify-center gap-2">
                  <Edit3 className="h-4 w-4" /> Edit
                </button>
                <button onClick={() => handleToggleStatus(selectedUser)} className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium flex items-center justify-center gap-2 ${
                  selectedUser.status === 'Active' ? 'border-amber-200 text-amber-600 hover:bg-amber-50' : 'border-green-200 text-green-600 hover:bg-green-50'
                }`}>
                  {selectedUser.status === 'Active' ? <><ShieldOff className="h-4 w-4" /> Suspend</> : <><ShieldCheck className="h-4 w-4" /> Activate</>}
                </button>
                <button onClick={() => setShowDeleteConfirm(selectedUser)} className="rounded-lg border border-red-200 px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ---------- DELETE CONFIRMATION MODAL ---------- */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" onClick={() => setShowDeleteConfirm(null)}>
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
              <div className="text-center">
                <div className="mx-auto h-12 w-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
                  <Trash2 className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">Delete User</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Are you sure you want to delete <strong>{showDeleteConfirm.name}</strong>? This action cannot be undone.
                </p>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowDeleteConfirm(null)} className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
                <button onClick={() => handleDeleteUser(showDeleteConfirm)} className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700">Delete</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
