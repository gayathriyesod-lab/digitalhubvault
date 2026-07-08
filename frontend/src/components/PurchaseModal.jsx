import React, { useEffect, useState } from 'react';
import { publicApi } from '../lib/api';
import { X, Loader2, CheckCircle2, ChevronRight, Lock, Zap, ShieldCheck } from 'lucide-react';

const PurchaseModal = () => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const openHandler = () => { setOpen(true); setSuccess(null); setError(null); };
    window.addEventListener('open-purchase-modal', openHandler);
    return () => window.removeEventListener('open-purchase-modal', openHandler);
  }, []);

  const close = () => { setOpen(false); setTimeout(() => { setSuccess(null); setError(null); }, 300); };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const res = await publicApi.createPurchase({ ...form, amount: 299 });
      setSuccess(res);
      setForm({ name: '', email: '', phone: '' });
    } catch (err) {
      setError(err.response?.data?.detail || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4" role="dialog">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={close} />
      <div className="relative w-full max-w-md rounded-2xl bg-white border border-orange-200 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
        <button onClick={close} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 z-10">
          <X className="w-4 h-4" />
        </button>

        {success ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <div className="font-black text-2xl text-slate-900 mt-5">Payment Successful!</div>
            <p className="text-slate-600 mt-2 text-sm">Your order has been confirmed.</p>
            <div className="mt-5 p-4 rounded-lg bg-orange-50 border border-orange-200 text-left">
              <div className="text-[10px] tracking-widest font-bold text-slate-500">ORDER ID</div>
              <div className="font-mono font-bold text-slate-900">{success.order_id}</div>
              <div className="text-[10px] tracking-widest font-bold text-slate-500 mt-3">DOWNLOAD ACCESS</div>
              <div className="text-sm text-slate-700 mt-1">Sent to your email within 2 minutes.</div>
            </div>
            <button onClick={close} className="mt-6 w-full inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-bold py-3 rounded-lg transition-all">
              Continue <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <>
            <div className="bg-gradient-to-br from-orange-500 to-amber-500 p-6 text-black">
              <div className="text-[10px] tracking-widest font-bold opacity-70">SECURE CHECKOUT</div>
              <div className="font-black text-2xl mt-1">Ultimate Mega Bundle</div>
              <div className="flex items-baseline gap-2 mt-3">
                <span className="text-4xl font-black">₹299</span>
                <span className="line-through opacity-60">₹2000</span>
                <span className="text-xs font-bold bg-black/15 px-2 py-0.5 rounded ml-1">90% OFF</span>
              </div>
              <div className="text-xs mt-2 opacity-80">One-time payment • Lifetime access • 1M+ assets</div>
            </div>

            <form onSubmit={submit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 tracking-wide">FULL NAME</label>
                <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-orange-200 bg-orange-50/40 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 tracking-wide">EMAIL ADDRESS</label>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-orange-200 bg-orange-50/40 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all" placeholder="you@example.com" />
                <div className="text-[11px] text-slate-500 mt-1">Download links will be sent here</div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 tracking-wide">PHONE (OPTIONAL)</label>
                <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-orange-200 bg-orange-50/40 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all" placeholder="+91 98765 43210" />
              </div>

              {error && <div className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg p-3">{error}</div>}

              <button disabled={loading} type="submit" className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-black text-lg py-4 rounded-xl shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all disabled:opacity-60">
                {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</> : <>Pay ₹299 & Unlock Access <ChevronRight className="w-5 h-5" /></>}
              </button>

              <div className="flex items-center justify-center gap-4 text-[11px] text-slate-500 pt-2">
                <div className="flex items-center gap-1"><Lock className="w-3 h-3" /> Secure</div>
                <div className="flex items-center gap-1"><Zap className="w-3 h-3" /> Instant</div>
                <div className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Guaranteed</div>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default PurchaseModal;
