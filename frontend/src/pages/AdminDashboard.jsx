import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { adminApi, publicApi } from '../lib/api';
import { LogOut, FileText, MessageSquare, ShoppingBag, LayoutDashboard, Loader2, Save, IndianRupee, TrendingUp, Users, Mail, Trash2, ExternalLink, ShieldCheck } from 'lucide-react';

const SIDEBAR = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'pages', label: 'Legal Pages', icon: FileText },
  { id: 'contacts', label: 'Contact Submissions', icon: MessageSquare },
  { id: 'purchases', label: 'Purchases', icon: ShoppingBag },
];

const PAGE_SLUGS = [
  { slug: 'privacy', label: 'Privacy Policy' },
  { slug: 'terms', label: 'Terms & Conditions' },
  { slug: 'refund', label: 'Refund Policy' },
  { slug: 'shipping', label: 'Shipping Policy' },
  { slug: 'contact', label: 'Contact Info' },
];

const StatCard = ({ icon: Icon, label, value, tone = 'orange' }) => (
  <div className="rounded-xl border border-orange-200/60 bg-white p-5">
    <div className={`w-10 h-10 rounded-lg bg-${tone}-100 border border-${tone}-300 flex items-center justify-center`}>
      <Icon className={`w-5 h-5 text-${tone}-600`} />
    </div>
    <div className="mt-3 text-xs tracking-widest text-slate-400 font-bold">{label}</div>
    <div className="text-2xl font-black text-slate-900 mt-1">{value}</div>
  </div>
);

const Overview = () => {
  const [stats, setStats] = useState(null);
  useEffect(() => { adminApi.stats().then(setStats).catch(() => {}); }, []);
  if (!stats) return <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-orange-500" /></div>;
  return (
    <div>
      <h2 className="font-black text-2xl text-slate-900">Overview</h2>
      <p className="text-slate-500 text-sm mt-1">Real-time snapshot of your business</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <StatCard icon={ShoppingBag} label="TOTAL PURCHASES" value={stats.total_purchases} tone="orange" />
        <StatCard icon={IndianRupee} label="TOTAL REVENUE" value={`\u20b9${stats.total_revenue.toLocaleString()}`} tone="emerald" />
        <StatCard icon={Mail} label="CONTACT SUBMISSIONS" value={stats.total_contacts} tone="amber" />
        <StatCard icon={TrendingUp} label="NEW MESSAGES" value={stats.new_contacts} tone="orange" />
      </div>
    </div>
  );
};

const PagesEditor = () => {
  const [selected, setSelected] = useState(PAGE_SLUGS[0].slug);
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    setLoading(true); setMsg(null);
    publicApi.getPage(selected).then((data) => setPage(data)).catch(() => {}).finally(() => setLoading(false));
  }, [selected]);

  const save = async () => {
    if (!page) return;
    setSaving(true); setMsg(null);
    try {
      const updated = await adminApi.updatePage(selected, { title: page.title, content: page.content });
      setPage(updated);
      setMsg({ type: 'success', text: 'Saved successfully' });
    } catch (e) {
      setMsg({ type: 'error', text: e.response?.data?.detail || 'Save failed' });
    } finally {
      setSaving(false);
      setTimeout(() => setMsg(null), 3000);
    }
  };

  return (
    <div>
      <h2 className="font-black text-2xl text-slate-900">Legal Pages</h2>
      <p className="text-slate-500 text-sm mt-1">Edit the content of your legal pages. Markdown supported.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {PAGE_SLUGS.map(p => (
          <button key={p.slug} onClick={() => setSelected(p.slug)} className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all ${selected === p.slug ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white border-orange-200 text-slate-700 hover:border-orange-400'}`}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-orange-200/60 bg-white p-6">
        {loading ? (
          <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-orange-500" /></div>
        ) : page ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Title</label>
              <input type="text" value={page.title} onChange={(e) => setPage({ ...page, title: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-orange-200 bg-orange-50/40 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Content (Markdown)</label>
              <textarea rows={22} value={page.content} onChange={(e) => setPage({ ...page, content: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-orange-200 bg-orange-50/40 text-slate-900 font-mono text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all resize-y" />
            </div>
            <div className="flex items-center gap-3">
              <button onClick={save} disabled={saving} className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-bold px-5 py-2.5 rounded-lg shadow-lg shadow-orange-500/20 transition-all disabled:opacity-60">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Changes
              </button>
              <a href={selected === 'contact' ? '/contact' : `/legal/${selected}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 font-semibold text-sm">
                Preview <ExternalLink className="w-4 h-4" />
              </a>
              {msg && <span className={`text-sm font-semibold ${msg.type === 'success' ? 'text-emerald-600' : 'text-red-600'}`}>{msg.text}</span>}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const load = () => {
    setLoading(true);
    adminApi.listContacts().then(setContacts).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const del = async (id) => {
    if (!confirm('Delete this message?')) return;
    await adminApi.deleteContact(id);
    setSelected(null);
    load();
  };

  const markRead = async (id) => {
    await adminApi.updateContactStatus(id, 'read');
    load();
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-orange-500" /></div>;

  return (
    <div>
      <h2 className="font-black text-2xl text-slate-900">Contact Submissions</h2>
      <p className="text-slate-500 text-sm mt-1">{contacts.length} total messages</p>

      <div className="mt-6 grid lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-orange-200/60 bg-white overflow-hidden">
          {contacts.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-sm">No messages yet</div>
          ) : contacts.map((c) => (
            <button key={c.id} onClick={() => { setSelected(c); if (c.status === 'new') markRead(c.id); }} className={`w-full text-left p-4 border-b border-orange-100 hover:bg-orange-50 transition-all ${selected?.id === c.id ? 'bg-orange-50' : ''}`}>
              <div className="flex items-center justify-between">
                <div className="font-bold text-slate-900">{c.name}</div>
                {c.status === 'new' && <span className="text-[10px] font-bold text-orange-700 bg-orange-100 border border-orange-300 rounded px-2 py-0.5">NEW</span>}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{c.email}</div>
              <div className="text-sm text-slate-700 mt-1 line-clamp-2">{c.subject || c.message}</div>
              <div className="text-[11px] text-slate-400 mt-1">{new Date(c.created_at).toLocaleString()}</div>
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-orange-200/60 bg-white p-6 h-fit">
          {selected ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="font-black text-lg text-slate-900">{selected.name}</div>
                  <a href={`mailto:${selected.email}`} className="text-orange-600 text-sm hover:underline">{selected.email}</a>
                </div>
                <button onClick={() => del(selected.id)} className="text-red-500 hover:text-red-600 p-2 rounded-lg hover:bg-red-50">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              {selected.subject && <div className="text-sm font-semibold text-slate-900">Re: {selected.subject}</div>}
              <div className="mt-3 p-4 rounded-lg bg-orange-50/60 border border-orange-100 text-slate-700 text-sm whitespace-pre-wrap">{selected.message}</div>
              <div className="text-[11px] text-slate-400 mt-3">Received: {new Date(selected.created_at).toLocaleString()}</div>
            </div>
          ) : (
            <div className="text-center text-slate-400 text-sm py-12">Select a message to view</div>
          )}
        </div>
      </div>
    </div>
  );
};

const Purchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    adminApi.listPurchases().then(setPurchases).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-orange-500" /></div>;

  return (
    <div>
      <h2 className="font-black text-2xl text-slate-900">Purchases</h2>
      <p className="text-slate-500 text-sm mt-1">{purchases.length} total orders</p>

      <div className="mt-6 rounded-xl border border-orange-200/60 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-orange-50 border-b border-orange-100">
              <tr>
                <th className="text-left px-4 py-3 font-bold text-slate-700 text-xs tracking-wider">ORDER ID</th>
                <th className="text-left px-4 py-3 font-bold text-slate-700 text-xs tracking-wider">CUSTOMER</th>
                <th className="text-left px-4 py-3 font-bold text-slate-700 text-xs tracking-wider">EMAIL</th>
                <th className="text-left px-4 py-3 font-bold text-slate-700 text-xs tracking-wider">AMOUNT</th>
                <th className="text-left px-4 py-3 font-bold text-slate-700 text-xs tracking-wider">STATUS</th>
                <th className="text-left px-4 py-3 font-bold text-slate-700 text-xs tracking-wider">DATE</th>
              </tr>
            </thead>
            <tbody>
              {purchases.length === 0 ? (
                <tr><td colSpan="6" className="px-4 py-12 text-center text-slate-400">No purchases yet</td></tr>
              ) : purchases.map((p) => (
                <tr key={p.id} className="border-b border-orange-50 hover:bg-orange-50/50">
                  <td className="px-4 py-3 font-mono text-xs text-slate-700">{p.order_id}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{p.name}</td>
                  <td className="px-4 py-3 text-slate-600">{p.email}</td>
                  <td className="px-4 py-3 font-bold text-slate-900">₹{p.amount}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] font-bold rounded px-2 py-1 border ${p.status === 'completed' ? 'text-emerald-700 bg-emerald-50 border-emerald-300' : 'text-amber-700 bg-amber-50 border-amber-300'}`}>{p.status.toUpperCase()}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{new Date(p.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');

  if (!localStorage.getItem('admin_token')) return <Navigate to="/admin/login" replace />;

  const logout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_username');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#fef8ee] font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-orange-200/60 min-h-screen p-5 hidden md:block">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-black text-slate-900 text-sm">DigitalHub</div>
            <div className="text-[10px] text-slate-500 tracking-widest">ADMIN</div>
          </div>
        </div>

        <nav className="space-y-1">
          {SIDEBAR.map((s) => (
            <button key={s.id} onClick={() => setTab(s.id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === s.id ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-black' : 'text-slate-700 hover:bg-orange-50'}`}>
              <s.icon className="w-4 h-4" /> {s.label}
            </button>
          ))}
        </nav>

        <button onClick={logout} className="absolute bottom-5 w-56 flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </aside>

      {/* Mobile top nav */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-orange-200/60 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-white" />
          </div>
          <span className="font-black text-slate-900 text-sm">Admin</span>
        </div>
        <select value={tab} onChange={(e) => setTab(e.target.value)} className="text-sm border border-orange-200 rounded-lg px-2 py-1.5">
          {SIDEBAR.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
        <button onClick={logout} className="text-red-500"><LogOut className="w-4 h-4" /></button>
      </div>

      {/* Content */}
      <main className="flex-1 p-6 md:p-10 mt-14 md:mt-0 max-w-full overflow-x-auto">
        {tab === 'overview' && <Overview />}
        {tab === 'pages' && <PagesEditor />}
        {tab === 'contacts' && <Contacts />}
        {tab === 'purchases' && <Purchases />}
      </main>
    </div>
  );
};

export default AdminDashboard;
