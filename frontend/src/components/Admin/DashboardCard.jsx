function DashboardCard({ title, value, icon: Icon, change, description }) {
  return (
    <div className="rounded-2xl border border-white/5 bg-[#1B2528] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#0B8787]/50">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-400">{title}</p>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B8787]/15 text-[#29C7BD]">
          <Icon size={22} />
        </div>
      </div>

      <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
        {value}
      </h2>

      {(change || description) && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          {change && (
            <span className="font-semibold text-[#29C7BD]">{change}</span>
          )}

          {description && (
            <span className="text-gray-500">{description}</span>
          )}
        </div>
      )}
    </div>
  );
}

export default DashboardCard;