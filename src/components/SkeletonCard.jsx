const SkeletonCard = () => {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-800">
      <div className="h-48 rounded-t-xl bg-slate-200 dark:bg-slate-700" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-700" />
        <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-700" />
        <div className="h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
      </div>
    </div>
  );
};

export default SkeletonCard;