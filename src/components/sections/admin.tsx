"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { db } from "@/lib/firebase";
import {
    collection, query, orderBy, onSnapshot, deleteDoc, doc, Timestamp
} from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import {
    Trash2, Mail, User, Clock, MessageSquare, X, LogIn, Layout, Save, Loader2
} from "lucide-react";
import { getSiteSettings, updateSiteSettings, SiteSettings } from "@/lib/site-settings";

interface ContactMessage {
    id: string;
    name: string;
    email: string;
    message: string;
    timestamp: Timestamp;
}

export function AdminDashboard({ onClose }: { onClose: () => void }) {
    const { user, loginWithGoogle, logout } = useAuth();
    const [activeTab, setActiveTab] = useState<"messages" | "content">("messages");
    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [loading, setLoading] = useState(true);
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [saving, setSaving] = useState(false);

    const adminEmail = "tasinahmed2508@gmail.com";
    const isAdmin = user?.email === adminEmail;

    useEffect(() => {
        if (!isAdmin) return;

        // Load Messages
        const q = query(collection(db, "contacts"), orderBy("timestamp", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const msgs = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as ContactMessage[];
            setMessages(msgs);
            setLoading(false);
        });

        // Load Settings
        getSiteSettings().then(setSettings);

        return () => unsubscribe();
    }, [isAdmin]);

    const handleDelete = async (id: string) => {
        if (window.confirm("Are you sure you want to delete this message?")) {
            try {
                await deleteDoc(doc(db, "contacts", id));
            } catch (error) {
                console.error("Error deleting message:", error);
            }
        }
    };

    const handleSaveSettings = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!settings) return;
        setSaving(true);
        try {
            await updateSiteSettings(settings);
            alert("Settings updated successfully!");
        } catch (error) {
            console.error("Error updating settings:", error);
            alert("Failed to update settings.");
        } finally {
            setSaving(false);
        }
    };

    if (!user) {
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl">
                <div className="p-8 rounded-3xl bg-neutral-900 border border-neutral-800 text-center max-w-md w-full">
                    <h2 className="text-2xl font-bold text-white mb-6">Admin Access</h2>
                    <p className="text-neutral-400 mb-8">Please sign in with your admin account to continue.</p>
                    <button
                        onClick={loginWithGoogle}
                        className="w-full py-3 rounded-xl bg-white text-black font-bold flex items-center justify-center gap-2 hover:bg-neutral-200 transition-all"
                    >
                        <LogIn size={20} />
                        Sign in with Google
                    </button>
                    <button onClick={onClose} className="mt-4 text-neutral-500 hover:text-white transition-colors">Close</button>
                </div>
            </div>
        );
    }

    if (!isAdmin) {
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl">
                <div className="p-8 rounded-3xl bg-neutral-900 border border-neutral-800 text-center max-w-md w-full">
                    <h2 className="text-2xl font-bold text-red-500 mb-6">Access Denied</h2>
                    <p className="text-neutral-400 mb-8">You do not have administrative privileges. Logged in as: {user.email}</p>
                    <button onClick={logout} className="w-full py-3 rounded-xl bg-neutral-800 text-white font-bold hover:bg-neutral-700 transition-all">Logout</button>
                    <button onClick={onClose} className="mt-4 text-neutral-500 hover:text-white transition-colors text-sm">Return to Portfolio</button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-neutral-950">
            <div className="max-w-6xl mx-auto p-4 md:p-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
                        <p className="text-neutral-400">Control your portfolio from one place</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onClose}
                            className="p-3 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-cyan-400 transition-all"
                        >
                            <X size={24} />
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-4 mb-8 border-b border-neutral-800 pb-px">
                    <button
                        onClick={() => setActiveTab("messages")}
                        className={`flex items-center gap-2 px-6 py-3 font-medium transition-all relative ${activeTab === "messages" ? "text-cyan-400" : "text-neutral-500 hover:text-neutral-300"
                            }`}
                    >
                        <MessageSquare size={18} />
                        Messages
                        {activeTab === "messages" && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400" />}
                    </button>
                    <button
                        onClick={() => setActiveTab("content")}
                        className={`flex items-center gap-2 px-6 py-3 font-medium transition-all relative ${activeTab === "content" ? "text-cyan-400" : "text-neutral-500 hover:text-neutral-300"
                            }`}
                    >
                        <Layout size={18} />
                        Website Content
                        {activeTab === "content" && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400" />}
                    </button>
                </div>

                <div className="pb-20">
                    {activeTab === "messages" ? (
                        <div className="space-y-6">
                            {loading ? (
                                <div className="flex justify-center py-20"><Loader2 className="animate-spin text-cyan-400" /></div>
                            ) : messages.length === 0 ? (
                                <div className="text-center py-20 border border-dashed border-neutral-800 rounded-3xl">
                                    <MessageSquare size={48} className="mx-auto text-neutral-700 mb-4" />
                                    <p className="text-neutral-500">No messages found yet.</p>
                                </div>
                            ) : (
                                messages.map((msg) => (
                                    <motion.div
                                        key={msg.id}
                                        layout
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 group"
                                    >
                                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                            <div className="space-y-4 flex-1">
                                                <div className="flex flex-wrap items-center gap-4">
                                                    <div className="flex gap-2 text-cyan-400 text-sm font-medium bg-cyan-400/5 px-3 py-1 rounded-full"><User size={14} />{msg.name}</div>
                                                    <div className="flex gap-2 text-teal-400 text-sm font-medium bg-teal-400/5 px-3 py-1 rounded-full"><Mail size={14} />{msg.email}</div>
                                                    <div className="flex gap-2 text-neutral-500 text-xs"><Clock size={14} />{msg.timestamp?.toDate().toLocaleString()}</div>
                                                </div>
                                                <p className="text-neutral-300 border-l-2 border-neutral-800 pl-4 py-1 italic">{msg.message}</p>
                                            </div>
                                            <button onClick={() => handleDelete(msg.id)} className="p-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"><Trash2 size={20} /></button>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>
                    ) : (
                        <div className="max-w-4xl">
                            {settings ? (
                                <form onSubmit={handleSaveSettings} className="space-y-12">
                                    <div className="space-y-6">
                                        <h3 className="text-xl font-bold text-white border-b border-neutral-800 pb-2">Hero Section</h3>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm text-neutral-400">Main Title</label>
                                                <input
                                                    value={settings.hero.title}
                                                    onChange={e => setSettings({ ...settings, hero: { ...settings.hero, title: e.target.value } })}
                                                    className="w-full px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-cyan-500/50 outline-none"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm text-neutral-400">Subtitle</label>
                                                <input
                                                    value={settings.hero.subtitle}
                                                    onChange={e => setSettings({ ...settings, hero: { ...settings.hero, subtitle: e.target.value } })}
                                                    className="w-full px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-cyan-500/50 outline-none"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm text-neutral-400">Tagline (Typewriter)</label>
                                            <input
                                                value={settings.hero.tagline}
                                                onChange={e => setSettings({ ...settings, hero: { ...settings.hero, tagline: e.target.value } })}
                                                className="w-full px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-cyan-500/50 outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <h3 className="text-xl font-bold text-white border-b border-neutral-800 pb-2">About Section</h3>
                                        <div className="space-y-2">
                                            <label className="text-sm text-neutral-400">Headline</label>
                                            <input
                                                value={settings.about.title}
                                                onChange={e => setSettings({ ...settings, about: { ...settings.about, title: e.target.value } })}
                                                className="w-full px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-cyan-500/50 outline-none"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm text-neutral-400">Short Intro</label>
                                            <textarea
                                                value={settings.about.description}
                                                onChange={e => setSettings({ ...settings, about: { ...settings.about, description: e.target.value } })}
                                                rows={3}
                                                className="w-full px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-cyan-500/50 outline-none resize-none"
                                            />
                                        </div>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm text-neutral-400">Story Paragraph 1</label>
                                                <textarea
                                                    value={settings.about.story_p1}
                                                    onChange={e => setSettings({ ...settings, about: { ...settings.about, story_p1: e.target.value } })}
                                                    rows={4}
                                                    className="w-full px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-cyan-500/50 outline-none resize-none text-sm"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm text-neutral-400">Story Paragraph 2</label>
                                                <textarea
                                                    value={settings.about.story_p2}
                                                    onChange={e => setSettings({ ...settings, about: { ...settings.about, story_p2: e.target.value } })}
                                                    rows={4}
                                                    className="w-full px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-cyan-500/50 outline-none resize-none text-sm"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="sticky bottom-8 left-0 right-0 flex justify-end">
                                        <button
                                            type="submit"
                                            disabled={saving}
                                            className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-cyan-500 text-white font-bold hover:bg-cyan-600 shadow-xl shadow-cyan-500/20 transition-all disabled:opacity-50"
                                        >
                                            {saving ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                                            Save Updates
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="flex justify-center py-20"><Loader2 className="animate-spin text-cyan-400" /></div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
