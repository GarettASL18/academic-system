import { Plus, Search } from "lucide-react";

export default function EnrollmentToolbar({
    search,
    setSearch,
    onNew
}) {

    return (

        <div className="mb-6 flex items-center justify-between">

            <div className="relative w-80">

                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                    type="text"
                    placeholder="Buscar estudiante..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-3"
                />

            </div>

            <button
                onClick={onNew}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
                <Plus size={18} />
                Nueva matrícula
            </button>

        </div>

    );

}