"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  FaUsers,
  FaBoxOpen,
  FaCog,
  FaTrash,
  FaBan,
  FaCheck,
  FaSave,
  FaSpinner,
  FaShieldAlt,
  FaSearch,
  FaSignOutAlt,
  FaTachometerAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import Link from "next/link";

interface UserRecord {
  _id: string;
  name: string;
  email: string;
  fullName: string;
  age: number;
  experience: string;
  role: string;
  createdAt: string;
}

interface PackageRecord {
  _id: string;
  userId: string;
  userEmail: string;
  planName: string;
  billing: string;
  price: number;
  status: string;
  cardHolder: string;
  cardNumber: string;
  createdAt: string;
}

interface Settings {
  contactEmail: string;
  contactPhone: string;
  companyName: string;
  address: string;
}

const tabs = [
  { id: "users", label: "Users", icon: FaUsers },
  { id: "packages", label: "Packages", icon: FaBoxOpen },
  { id: "settings", label: "Settings", icon: FaCog },
];

export default function AdminDashboard() {
  const router = useRouter();
  const { isLoggedIn, isAdmin, token, loading: authLoading, user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("users");

  // Users state
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [userSearch, setUserSearch] = useState("");

  // Packages state
  const [packages, setPackages] = useState<PackageRecord[]>([]);
  const [packagesLoading, setPackagesLoading] = useState(false);

  // Settings state
  const [settings, setSettings] = useState<Settings>({
    contactEmail: "sales@lgdtrade.com",
    contactPhone: "+1 (555) 000-0000",
    companyName: "LGD Hub",
    address: "Diamond District, New York, NY 10036",
  });
  const [settingsSaving, setSettingsSaving] = useState(false);

  // Action loading states
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [seizingId, setSeizingId] = useState<string | null>(null);

  // Redirect if not admin
  useEffect(() => {
    if (!authLoading && (!isLoggedIn || !isAdmin)) {
      router.push("/login");
    }
  }, [authLoading, isLoggedIn, isAdmin, router]);

  // Fetch users
  const fetchUsers = useCallback(async () => {
    if (!token) return;
    setUsersLoading(true);
    try {
      const res = await fetch("/api/auth/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setUsers(data.users || []);
      }
    } catch {
      toast.error("Failed to load users");
    }
    setUsersLoading(false);
  }, [token]);

  // Fetch packages
  const fetchPackages = useCallback(async () => {
    if (!token) return;
    setPackagesLoading(true);
    try {
      const res = await fetch("/api/packages", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setPackages(data.packages || []);
      }
    } catch {
      toast.error("Failed to load packages");
    }
    setPackagesLoading(false);
  }, [token]);

  // Fetch settings
  const fetchSettings = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/settings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success && data.settings) {
        setSettings(data.settings);
      }
    } catch {
      // Use defaults
    }
  }, [token]);

  useEffect(() => {
    if (token && isAdmin) {
      if (activeTab === "users") fetchUsers();
      if (activeTab === "packages") fetchPackages();
      if (activeTab === "settings") fetchSettings();
    }
  }, [activeTab, token, isAdmin, fetchUsers, fetchPackages, fetchSettings]);

  // Delete user
  const handleDeleteUser = async (userId: string) => {
    if (!confirm("Are you sure you want to delete this user? This action cannot be undone.")) return;
    setDeletingId(userId);
    try {
      const res = await fetch(`/api/auth/users/${userId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        toast.success("User deleted successfully");
        setUsers((prev) => prev.filter((u) => u._id !== userId));
      } else {
        toast.error(data.error || "Failed to delete user");
      }
    } catch {
      toast.error("Network error");
    }
    setDeletingId(null);
  };

  // Seize / Unsieize package
  const handleToggleSeize = async (pkgId: string, currentStatus: string) => {
    const newStatus = currentStatus === "seized" ? "active" : "seized";
    setSeizingId(pkgId);
    try {
      const res = await fetch(`/api/packages/${pkgId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Package ${newStatus === "seized" ? "seized" : "reactivated"} successfully`);
        setPackages((prev) =>
          prev.map((p) => (p._id === pkgId ? { ...p, status: newStatus } : p))
        );
      } else {
        toast.error(data.error || "Failed to update package");
      }
    } catch {
      toast.error("Network error");
    }
    setSeizingId(null);
  };

  // Save settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Settings saved successfully");
      } else {
        toast.error(data.error || "Failed to save settings");
      }
    } catch {
      toast.error("Network error");
    }
    setSettingsSaving(false);
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  // Filter users
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
      (u.fullName && u.fullName.toLowerCase().includes(userSearch.toLowerCase()))
  );

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const maskCard = (num: string) => {
    if (!num || num.length < 4) return "••••";
    return `•••• ${num.slice(-4)}`;
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <FaSpinner className="animate-spin text-emerald-400 text-3xl" />
      </div>
    );
  }

  if (!isLoggedIn || !isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      {/* Top Header Bar */}
      <div className="w-full bg-[#111] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
              <FaShieldAlt className="text-white text-sm" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-white leading-tight">Admin Dashboard</h1>
              <p className="text-[11px] text-gray-500 font-medium">
                Signed in as <span className="text-emerald-400">{user?.name}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs text-gray-400 hover:text-white font-semibold transition-colors"
            >
              ← Back to Site
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-gray-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              <FaSignOutAlt className="text-[10px]" /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0 }}
            className="bg-[#111] border border-white/10 rounded-xl p-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                <FaUsers className="text-emerald-400" />
              </div>
              <div>
                <p className="text-2xl font-black text-white">{users.length}</p>
                <p className="text-xs text-gray-500 font-semibold">Total Users</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#111] border border-white/10 rounded-xl p-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/15 flex items-center justify-center">
                <FaBoxOpen className="text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-black text-white">{packages.length}</p>
                <p className="text-xs text-gray-500 font-semibold">Active Packages</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#111] border border-white/10 rounded-xl p-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/15 flex items-center justify-center">
                <FaTachometerAlt className="text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-black text-white">
                  ${packages.reduce((sum, p) => sum + (p.price || 0), 0).toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 font-semibold">Monthly Revenue</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 bg-[#111] border border-white/10 rounded-xl p-1.5 w-fit">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-900/30"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="text-xs" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* ——— USERS TAB ——— */}
          {activeTab === "users" && (
            <div className="bg-[#111] border border-white/10 rounded-2xl overflow-hidden">
              <div className="p-5 border-b border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-white">User Management</h2>
                  <p className="text-xs text-gray-500 mt-0.5">View and manage all registered users.</p>
                </div>
                <div className="relative w-full sm:w-auto">
                  <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="w-full sm:w-64 bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm font-semibold focus:outline-none focus:border-emerald-500 text-white placeholder:text-gray-600"
                    placeholder="Search users..."
                  />
                </div>
              </div>

              {usersLoading ? (
                <div className="flex items-center justify-center py-20">
                  <FaSpinner className="animate-spin text-emerald-400 text-2xl" />
                </div>
              ) : filteredUsers.length === 0 ? (
                <div className="text-center py-20 text-gray-500 text-sm font-medium">
                  {userSearch ? "No users match your search." : "No users found."}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-xs font-bold uppercase text-gray-500 tracking-wider">
                        <th className="text-left px-5 py-3">Name</th>
                        <th className="text-left px-5 py-3">Email</th>
                        <th className="text-left px-5 py-3">Age</th>
                        <th className="text-left px-5 py-3">Experience</th>
                        <th className="text-left px-5 py-3">Role</th>
                        <th className="text-left px-5 py-3">Joined</th>
                        <th className="text-right px-5 py-3">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((u) => (
                        <tr
                          key={u._id}
                          className="border-b border-white/5 hover:bg-white/[0.03] transition-colors"
                        >
                          <td className="px-5 py-3.5">
                            <div>
                              <p className="font-bold text-white">{u.name}</p>
                              {u.fullName && (
                                <p className="text-[11px] text-gray-500">{u.fullName}</p>
                              )}
                            </div>
                          </td>
                          <td className="px-5 py-3.5 text-gray-300 font-medium">{u.email}</td>
                          <td className="px-5 py-3.5 text-gray-400">{u.age || "—"}</td>
                          <td className="px-5 py-3.5 text-gray-400 max-w-[140px] truncate">
                            {u.experience || "—"}
                          </td>
                          <td className="px-5 py-3.5">
                            <span
                              className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider ${
                                u.role === "admin"
                                  ? "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30"
                                  : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                              }`}
                            >
                              {u.role}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-gray-500 text-xs font-medium">
                            {formatDate(u.createdAt)}
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            {u.role !== "admin" && (
                              <button
                                onClick={() => handleDeleteUser(u._id)}
                                disabled={deletingId === u._id}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold hover:bg-red-500/20 transition-all cursor-pointer disabled:opacity-50"
                              >
                                {deletingId === u._id ? (
                                  <FaSpinner className="animate-spin text-[10px]" />
                                ) : (
                                  <FaTrash className="text-[10px]" />
                                )}
                                Delete
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="px-5 py-3 border-t border-white/10 text-xs text-gray-600 font-medium">
                Showing {filteredUsers.length} of {users.length} users
              </div>
            </div>
          )}

          {/* ——— PACKAGES TAB ——— */}
          {activeTab === "packages" && (
            <div className="bg-[#111] border border-white/10 rounded-2xl overflow-hidden">
              <div className="p-5 border-b border-white/10">
                <h2 className="text-lg font-bold text-white">Package Management</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  View all subscriptions. Seize packages to suspend access.
                </p>
              </div>

              {packagesLoading ? (
                <div className="flex items-center justify-center py-20">
                  <FaSpinner className="animate-spin text-emerald-400 text-2xl" />
                </div>
              ) : packages.length === 0 ? (
                <div className="text-center py-20 text-gray-500 text-sm font-medium">
                  No packages found.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-xs font-bold uppercase text-gray-500 tracking-wider">
                        <th className="text-left px-5 py-3">User</th>
                        <th className="text-left px-5 py-3">Plan</th>
                        <th className="text-left px-5 py-3">Billing</th>
                        <th className="text-left px-5 py-3">Price</th>
                        <th className="text-left px-5 py-3">Card</th>
                        <th className="text-left px-5 py-3">Status</th>
                        <th className="text-left px-5 py-3">Date</th>
                        <th className="text-right px-5 py-3">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {packages.map((pkg) => (
                        <tr
                          key={pkg._id}
                          className="border-b border-white/5 hover:bg-white/[0.03] transition-colors"
                        >
                          <td className="px-5 py-3.5">
                            <div>
                              <p className="font-bold text-white">{pkg.cardHolder || "—"}</p>
                              <p className="text-[11px] text-gray-500">{pkg.userEmail}</p>
                            </div>
                          </td>
                          <td className="px-5 py-3.5">
                            <span
                              className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider ${
                                pkg.planName === "premium"
                                  ? "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30"
                                  : pkg.planName === "standard"
                                  ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                                  : "bg-slate-500/15 text-slate-400 border border-slate-500/30"
                              }`}
                            >
                              {pkg.planName}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-gray-400 capitalize text-xs font-semibold">
                            {pkg.billing}
                          </td>
                          <td className="px-5 py-3.5 text-white font-bold">${pkg.price}/mo</td>
                          <td className="px-5 py-3.5 text-gray-500 font-mono text-xs">
                            {maskCard(pkg.cardNumber)}
                          </td>
                          <td className="px-5 py-3.5">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider ${
                                pkg.status === "seized"
                                  ? "bg-red-500/15 text-red-400 border border-red-500/30"
                                  : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                              }`}
                            >
                              {pkg.status === "seized" ? (
                                <FaBan className="text-[8px]" />
                              ) : (
                                <FaCheck className="text-[8px]" />
                              )}
                              {pkg.status || "active"}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-gray-500 text-xs font-medium">
                            {formatDate(pkg.createdAt)}
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <button
                              onClick={() => handleToggleSeize(pkg._id, pkg.status)}
                              disabled={seizingId === pkg._id}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer disabled:opacity-50 ${
                                pkg.status === "seized"
                                  ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20"
                                  : "bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20"
                              }`}
                            >
                              {seizingId === pkg._id ? (
                                <FaSpinner className="animate-spin text-[10px]" />
                              ) : pkg.status === "seized" ? (
                                <FaCheck className="text-[10px]" />
                              ) : (
                                <FaBan className="text-[10px]" />
                              )}
                              {pkg.status === "seized" ? "Unseize" : "Seize"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="px-5 py-3 border-t border-white/10 text-xs text-gray-600 font-medium">
                Showing {packages.length} packages
              </div>
            </div>
          )}

          {/* ——— SETTINGS TAB ——— */}
          {activeTab === "settings" && (
            <div className="bg-[#111] border border-white/10 rounded-2xl overflow-hidden">
              <div className="p-5 border-b border-white/10">
                <h2 className="text-lg font-bold text-white">Platform Settings</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Configure your platform contact info and company details.
                </p>
              </div>

              <form onSubmit={handleSaveSettings} className="p-6 space-y-5 max-w-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-1.5">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={settings.companyName}
                      onChange={(e) =>
                        setSettings({ ...settings, companyName: e.target.value })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-emerald-500 text-white placeholder:text-gray-600"
                      placeholder="LGD Hub"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-1.5">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={settings.contactEmail}
                      onChange={(e) =>
                        setSettings({ ...settings, contactEmail: e.target.value })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-emerald-500 text-white placeholder:text-gray-600"
                      placeholder="sales@lgdtrade.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-1.5">
                      Contact Phone
                    </label>
                    <input
                      type="text"
                      value={settings.contactPhone}
                      onChange={(e) =>
                        setSettings({ ...settings, contactPhone: e.target.value })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-emerald-500 text-white placeholder:text-gray-600"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-1.5">
                      Address
                    </label>
                    <input
                      type="text"
                      value={settings.address}
                      onChange={(e) =>
                        setSettings({ ...settings, address: e.target.value })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-emerald-500 text-white placeholder:text-gray-600"
                      placeholder="Diamond District, New York"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <button
                    type="submit"
                    disabled={settingsSaving}
                    className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white rounded-xl font-bold text-sm tracking-wide uppercase transition-all duration-200 cursor-pointer shadow-lg shadow-emerald-900/30 disabled:opacity-60"
                  >
                    {settingsSaving ? (
                      <FaSpinner className="animate-spin text-xs" />
                    ) : (
                      <FaSave className="text-xs" />
                    )}
                    {settingsSaving ? "Saving..." : "Save Settings"}
                  </button>
                </div>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
