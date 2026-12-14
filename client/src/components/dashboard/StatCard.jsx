import React from 'react';

const StatCard = ({ title, value, subtitle, icon }) => {
  const style = title.includes('Completed')
    ? 'bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-lg shadow-emerald-200/60'
    : title.includes('Progress')
      ? 'bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-200/60'
      : title.includes('Pending')
        ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-200/60'
        : 'bg-gradient-to-br from-indigo-500 to-blue-500 text-white shadow-lg shadow-indigo-200/60';

  const tint = title.includes('Completed')
    ? 'border-emerald-100 bg-gradient-to-br from-white to-emerald-50/70'
    : title.includes('Progress')
      ? 'border-violet-100 bg-gradient-to-br from-white to-violet-50/70'
      : title.includes('Pending')
        ? 'border-amber-100 bg-gradient-to-br from-white to-amber-50/70'
        : 'border-indigo-100 bg-gradient-to-br from-white to-indigo-50/70';

  return (
    <div className={`rounded-2xl border p-5 shadow-[0_10px_30px_rgba(79,70,229,.055)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(79,70,229,.10)] ${tint}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#64748B]">{title}</p>
          <p className="mt-2 text-[32px] font-bold leading-none tracking-tight text-[#1E1B4B]">{value}</p>
          {subtitle && <p className="mt-2 text-xs font-medium text-slate-400">{subtitle}</p>}
        </div>
        {icon && <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${style}`}>{icon}</div>}
      </div>
    </div>
  );
};

StatCard.defaultProps = {
  icon: null,
};

export default StatCard;
