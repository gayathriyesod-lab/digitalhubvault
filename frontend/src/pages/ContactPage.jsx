import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { publicApi } from '../lib/api';
import { ChevronLeft, Loader2, Mail, MapPin, Clock, MessageSquare, CheckCircle2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await publicApi.submitContact(form);
      setSuccess(res.message);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.detail || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fef8ee] font-sans">
      <Header />
      <main className="pt-28 pb-20">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <Link to="/" className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 font-semibold text-sm mb-6">
            <ChevronLeft className="w-4 h-4" /> Back to Home
          </Link>

          <div className="text-center mb-10">
            <div className="inline-block px-4 py-1.5 rounded-full border border-orange-300 bg-orange-100 text-orange-700 text-xs font-bold tracking-[0.2em]">CONTACT US</div>
            <h1 className="font-black text-4xl md:text-5xl mt-4 text-slate-900 tracking-tight">
              We&apos;d Love to <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Hear from You</span>
            </h1>
            <p className="text-slate-600 mt-4 max-w-xl mx-auto">Questions about the Mega Bundle? Need help with downloads? Send us a message and we&apos;ll respond within 24 hours.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Info cards */}
            <div className="space-y-4">
              {[
                { icon: Mail, title: 'Email Us', text: 'digitalhubvault@gmail.com' },
                { icon: Clock, title: 'Response Time', text: 'Within 24 hours' },
                { icon: MapPin, title: 'Location', text: 'Mumbai, Maharashtra, India' },
                { icon: MessageSquare, title: 'Business Hours', text: 'Mon\u2013Sat, 10 AM \u2013 7 PM IST' },
              ].map((c, i) => (
                <div key={i} className="rounded-xl border border-orange-200/60 bg-white p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 border border-orange-300 flex items-center justify-center shrink-0">
                      <c.icon className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{c.title}</div>
                      <div className="text-slate-600 text-sm mt-0.5">{c.text}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="md:col-span-2 rounded-2xl border border-orange-200/60 bg-white p-6 md:p-8 shadow-sm">
              {success ? (
                <div className="py-16 text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div className="font-black text-2xl text-slate-900 mt-5">Message Sent!</div>
                  <p className="text-slate-600 mt-2 max-w-sm mx-auto">{success}</p>
                  <button onClick={() => setSuccess(null)} className="mt-6 inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-bold px-5 py-3 rounded-lg text-sm transition-all">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Your Name</label>
                      <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-orange-200 bg-orange-50/40 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
                      <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-orange-200 bg-orange-50/40 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all" placeholder="you@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Subject</label>
                    <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-orange-200 bg-orange-50/40 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all" placeholder="Question about the bundle" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Message</label>
                    <textarea required rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-orange-200 bg-orange-50/40 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all resize-none" placeholder="Tell us how we can help..." />
                  </div>
                  {error && <div className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg p-3">{error}</div>}
                  <button disabled={loading} type="submit" className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-bold px-6 py-3 rounded-lg shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all disabled:opacity-60 disabled:cursor-not-allowed">
                    {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
