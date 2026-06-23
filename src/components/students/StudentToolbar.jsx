import { Plus, Search } from "lucide-react";

export default function StudentToolbar({ onNewStudent }) {
  return (
    <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

      <div className="relative w-full lg:w-96">

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Buscar estudiante..."
          className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-blue-600"
        />

      </div>

      <button
        onClick={onNewStudent}
        className="
          flex
          items-center
          justify-center
          gap-2
          rounded-xl
          bg-blue-700
          px-5
          py-3
          font-medium
          text-white
          transition
          hover:bg-blue-800
        "
      >
        <Plus size={18} />

        Nuevo estudiante
      </button>

    </div>
  );
}