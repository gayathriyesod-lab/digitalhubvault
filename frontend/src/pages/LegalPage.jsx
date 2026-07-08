import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { publicApi } from '../lib/api';
import Markdown from '../lib/markdown';
import { ChevronLeft, Loader2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const LegalPage = ({ slugProp }) => {
  const params = useParams();
  const slug = slugProp || params.slug;
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    publicApi.getPage(slug)
      .then((data) => { setPage(data); setError(null); })
      .catch((e) => setError(e.response?.data?.detail || 'Failed to load page'))
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <div className="min-h-screen bg-[#fef8ee] font-sans">
      <Header />
      <main className="pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <Link to="/" className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 font-semibold text-sm mb-6">
            <ChevronLeft className="w-4 h-4" /> Back to Home
          </Link>

          {loading && (
            <div className="py-24 flex flex-col items-center text-slate-500">
              <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
              <div className="mt-3 text-sm">Loading page...</div>
            </div>
          )}

          {error && !loading && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
              {error}
            </div>
          )}

          {page && !loading && (
            <article className="rounded-2xl border border-orange-200/60 bg-white p-8 md:p-12 shadow-sm">
              <div className="text-xs text-slate-400 mb-2">Last updated: {new Date(page.updated_at).toLocaleDateString()}</div>
              <Markdown content={page.content} />
            </article>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LegalPage;
