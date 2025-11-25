import React from 'react';

const LoadingSkeleton: React.FC = () => {
  return (
    <div className="w-full animate-pulse space-y-6">
      <div className="h-8 bg-slate-200 rounded w-1/3"></div>
      <div className="space-y-3">
        <div className="h-4 bg-slate-200 rounded w-full"></div>
        <div className="h-4 bg-slate-200 rounded w-5/6"></div>
        <div className="h-4 bg-slate-200 rounded w-4/6"></div>
      </div>
      <div className="h-32 bg-slate-100 rounded-lg border border-slate-200 p-4">
        <div className="h-6 bg-slate-200 rounded w-1/4 mb-4"></div>
        <div className="h-4 bg-slate-200 rounded w-full mb-2"></div>
        <div className="h-4 bg-slate-200 rounded w-full mb-2"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="h-24 bg-emerald-50 rounded-lg"></div>
        <div className="h-24 bg-blue-50 rounded-lg"></div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;