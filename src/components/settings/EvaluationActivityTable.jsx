import {
    Pencil,
    Trash2
} from "lucide-react";

export default function EvaluationActivityTable({

    activities = [],

    onEdit,

    onDelete

}) {

    return (

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

            <table className="min-w-full">

                <thead className="bg-gray-100">

                    <tr className="text-left text-sm font-semibold text-gray-700">

                        <th className="px-6 py-4">

                            Tipo

                        </th>

                        <th className="px-6 py-4">

                            Nombre

                        </th>

                        <th className="px-6 py-4">

                            Puntos

                        </th>

                        <th className="px-6 py-4">

                            Estado

                        </th>

                        <th className="px-6 py-4 text-center">

                            Acciones

                        </th>

                    </tr>

                </thead>

                <tbody>

                    {

                        activities.length === 0 ? (

                            <tr>

                                <td

                                    colSpan={5}

                                    className="py-16 text-center text-gray-500"

                                >

                                    No existen actividades registradas.

                                </td>

                            </tr>

                        ) : (

                            activities.map((activity) => (

                                <tr

                                    key={activity.id}

                                    className="border-t transition hover:bg-blue-50"

                                >

                                    <td className="px-6 py-4">

                                        {activity.type}

                                    </td>

                                    <td className="px-6 py-4">

                                        {activity.name}

                                    </td>

                                    <td className="px-6 py-4 font-semibold text-blue-700">

                                        {activity.points}

                                    </td>

                                    <td className="px-6 py-4">

                                        <span

                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${

                                                activity.status === "Activo"

                                                    ? "bg-green-100 text-green-700"

                                                    : "bg-red-100 text-red-700"

                                            }`}

                                        >

                                            {activity.status}

                                        </span>

                                    </td>

                                    <td className="px-6 py-4">

                                        <div className="flex justify-center gap-2">

                                            <button

                                                onClick={() => onEdit?.(activity)}

                                                className="rounded-lg p-2 text-amber-500 transition hover:bg-amber-100"

                                                title="Editar"

                                            >

                                                <Pencil size={18} />

                                            </button>

                                            <button

                                                onClick={() => onDelete?.(activity)}

                                                className="rounded-lg p-2 text-red-600 transition hover:bg-red-100"

                                                title="Eliminar"

                                            >

                                                <Trash2 size={18} />

                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        )

                    }

                </tbody>

            </table>

        </div>

    );

}