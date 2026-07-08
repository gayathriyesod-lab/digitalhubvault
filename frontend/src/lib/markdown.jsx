// Simple markdown to HTML renderer for legal pages (h1-h3, bold, lists, paragraphs)
import React from 'react';

const renderInline = (text) => {
  // bold **text**
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**')) {
      return <strong key={i} className="text-slate-900 font-semibold">{p.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={i}>{p}</React.Fragment>;
  });
};

export const Markdown = ({ content }) => {
  if (!content) return null;
  const lines = content.split('\n');
  const blocks = [];
  let listBuffer = [];
  let listType = null;

  const flushList = () => {
    if (listBuffer.length) {
      const Tag = listType === 'ol' ? 'ol' : 'ul';
      blocks.push(
        <Tag key={blocks.length} className={`${listType === 'ol' ? 'list-decimal' : 'list-disc'} pl-6 space-y-2 my-4 text-slate-700`}>
          {listBuffer.map((li, i) => <li key={i}>{renderInline(li)}</li>)}
        </Tag>
      );
      listBuffer = [];
      listType = null;
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) { flushList(); return; }
    if (trimmed.startsWith('# ')) { flushList(); blocks.push(<h1 key={idx} className="font-black text-3xl md:text-4xl text-slate-900 mt-8 mb-6">{trimmed.slice(2)}</h1>); return; }
    if (trimmed.startsWith('## ')) { flushList(); blocks.push(<h2 key={idx} className="font-black text-2xl text-slate-900 mt-8 mb-3">{trimmed.slice(3)}</h2>); return; }
    if (trimmed.startsWith('### ')) { flushList(); blocks.push(<h3 key={idx} className="font-bold text-xl text-slate-900 mt-6 mb-2">{trimmed.slice(4)}</h3>); return; }
    // ordered list
    const olMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
    if (olMatch) { if (listType !== 'ol') flushList(); listType = 'ol'; listBuffer.push(olMatch[2]); return; }
    // unordered list
    if (trimmed.startsWith('- ')) { if (listType !== 'ul') flushList(); listType = 'ul'; listBuffer.push(trimmed.slice(2)); return; }
    // paragraph
    flushList();
    blocks.push(<p key={idx} className="text-slate-700 leading-relaxed my-3">{renderInline(trimmed)}</p>);
  });
  flushList();

  return <div className="prose-content">{blocks}</div>;
};

export default Markdown;
