import { ArrowRight } from "lucide-react";

export default function QuickActionCard({
  title,
  description,
  icon,
}) {
  return (
    <div className="group cursor-pointer rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
        {icon}
      </div>

      <h3 className="text-lg font-semibold text-gray-800">
        {title}
      </h3>

      <p className="mt-2 text-sm text-gray-500">
        {description}
      </p>

      <div className="mt-6 flex items-center gap-2 text-blue-700 font-medium group-hover:gap-3 transition-all">
        Ir al módulo
        <ArrowRight size={18} />
      </div>

    </div>
  );
}