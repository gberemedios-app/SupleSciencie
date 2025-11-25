import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  // A simple parser to handle basic markdown structure returned by the AI
  // Splitting by lines to handle block elements
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  
  let listBuffer: React.ReactNode[] = [];
  let inList = false;

  lines.forEach((line, index) => {
    const key = `line-${index}`;
    const trimmed = line.trim();

    // Headers
    if (trimmed.startsWith('### ')) {
      if (inList) { elements.push(<ul key={`ul-${index}`} className="list-disc pl-5 mb-4 space-y-1 text-slate-700">{listBuffer}</ul>); listBuffer = []; inList = false; }
      elements.push(<h3 key={key} className="text-xl font-semibold text-emerald-800 mt-6 mb-3">{parseInline(trimmed.substring(4))}</h3>);
    } else if (trimmed.startsWith('## ')) {
      if (inList) { elements.push(<ul key={`ul-${index}`} className="list-disc pl-5 mb-4 space-y-1 text-slate-700">{listBuffer}</ul>); listBuffer = []; inList = false; }
      elements.push(<h2 key={key} className="text-2xl font-bold text-slate-900 mt-8 mb-4 border-b border-emerald-100 pb-2">{parseInline(trimmed.substring(3))}</h2>);
    } else if (trimmed.startsWith('# ')) {
      if (inList) { elements.push(<ul key={`ul-${index}`} className="list-disc pl-5 mb-4 space-y-1 text-slate-700">{listBuffer}</ul>); listBuffer = []; inList = false; }
      elements.push(<h1 key={key} className="text-3xl font-bold text-slate-900 mt-4 mb-6">{parseInline(trimmed.substring(2))}</h1>);
    }
    // Lists
    else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      inList = true;
      listBuffer.push(<li key={`li-${index}`}>{parseInline(trimmed.substring(2))}</li>);
    } 
    // Regular text (paragraphs)
    else if (trimmed.length > 0) {
      if (inList) { elements.push(<ul key={`ul-${index}`} className="list-disc pl-5 mb-4 space-y-1 text-slate-700">{listBuffer}</ul>); listBuffer = []; inList = false; }
      elements.push(<p key={key} className="mb-4 text-slate-700 leading-relaxed">{parseInline(trimmed)}</p>);
    } else {
        // Empty lines - if we were in a list, close it
        if (inList) { elements.push(<ul key={`ul-${index}`} className="list-disc pl-5 mb-4 space-y-1 text-slate-700">{listBuffer}</ul>); listBuffer = []; inList = false; }
    }
  });

  // Flush remaining list
  if (inList) { elements.push(<ul key="ul-final" className="list-disc pl-5 mb-4 space-y-1 text-slate-700">{listBuffer}</ul>); }

  return <div>{elements}</div>;
};

// Helper to parse **bold** and *italic*
const parseInline = (text: string): React.ReactNode => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};

export default MarkdownRenderer;