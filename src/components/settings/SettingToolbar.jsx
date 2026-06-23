import { Plus, Search } from "lucide-react";

export default function SettingToolbar({

    search,

    setSearch,

    onNew,

    buttonText = "Nuevo"

}) {

    return (

        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            <div className="relative w-full md:w-96">

                <Search

                    size={18}

                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"

                />

                <input

                    type="text"

                    value={search}

                    onChange={(e) => setSearch(e.target.value)}

                    placeholder="Buscar..."

                    className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-blue-500"

                />

            </div>

            <button

                onClick={onNew}

                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"

            >

                <Plus size={18} />

                {buttonText}

            </button>

        </div>

    );

}