import {
    Pencil,
    Trash2,
    Settings
} from "lucide-react";

export default function EvaluationSystemCard({

    system,

    onEdit,

    onDelete,

    onConfigure

}) {

    return (

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

            <div className="flex items-start justify-between">

                <div>

                    <h3 className="text-lg font-bold text-gray-800">

                        {system.name}

                    </h3>

                    <p className="mt-2 text-sm text-gray-500">

                        {system.description || "Sin descripción."}

                    </p>

                </div>

                <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        system.status === "Activo"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                    }`}
                >

                    {system.status}

                </span>

            </div>

            <div className="mt-6 flex justify-end gap-2">

                <button
                    onClick={() => onEdit(system)}
                    className="rounded-lg p-2 text-amber-500 hover:bg-amber-100"
                >

                    <Pencil size={18} />

                </button>

                <button
                    onClick={() => onConfigure(system)}
                    className="rounded-lg p-2 text-blue-700 hover:bg-blue-100"
                >

                    <Settings size={18} />

                </button>

                <button
                    onClick={() => onDelete(system)}
                    className="rounded-lg p-2 text-red-600 hover:bg-red-100"
                >

                    <Trash2 size={18} />

                </button>

            </div>

        </div>

    );

}