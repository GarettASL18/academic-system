export default function StatCard({
  title,
  value,
  icon,
  color = "blue",
}) {

  const colors = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    orange: "bg-orange-100 text-orange-700",
    purple: "bg-purple-100 text-purple-700",
  };

  return (

    <div
      className="
        group
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-6
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
    >

      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-800">
            {value}
          </h2>

        </div>

        <div
          className={`
            h-14
            w-14
            rounded-xl
            flex
            items-center
            justify-center
            ${colors[color]}
          `}
        >
          {icon}
        </div>

      </div>

      <div className="mt-6 flex items-center justify-between">

        <span className="text-sm text-gray-400">

          Información actual

        </span>

        <span
          className="
            text-sm
            font-medium
            text-green-600
          "
        >

          Disponible

        </span>

      </div>

    </div>

  );

}