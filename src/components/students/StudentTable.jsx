
import {
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

export default function StudentTable({

    students = [],

    onEdit,

    onDelete,

    onView

}) {

    return (

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

            <table className="min-w-full">

                <thead className="bg-gray-100">

                    <tr className="text-left text-sm font-semibold text-gray-700">

                        <th className="px-6 py-4">Código</th>

                        <th className="px-6 py-4">Nombre</th>

                        <th className="px-6 py-4">Sexo</th>

                        <th className="px-6 py-4">Tutor</th>

                        <th className="px-6 py-4">Estado</th>

                        <th className="px-6 py-4 text-center">

                            Acciones

                        </th>

                    </tr>

                </thead>

                <tbody>

                    {

                        students.length === 0 ? (

                            <tr>

                                <td
                                    colSpan={6}
                                    className="py-16 text-center text-gray-500"
                                >

                                    No hay estudiantes registrados.

                                </td>

                            </tr>

                        ) : (

                            students.map((student) => (

                                <tr
                                    key={student.id}
                                    className="border-t transition hover:bg-blue-50"
                                >

                                    <td className="px-6 py-4 font-semibold text-blue-700">

                                        {student.code}

                                    </td>

                                    <td className="px-6 py-4">

                                        {student.fullName}

                                    </td>

                                    <td className="px-6 py-4">

                                        {student.gender}

                                    </td>

                                    <td className="px-6 py-4">

                                        {student.guardian}

                                    </td>

                                    <td className="px-6 py-4">

                                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">

                                            {student.status}

                                        </span>

                                    </td>

                                    <td className="px-6 py-4">

                                        <div className="flex justify-center gap-2">

                                            <button

                                                onClick={() => onView?.(student)}

                                                className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-100"

                                                title="Ver"

                                            >

                                                <Eye size={18} />

                                            </button>

                                            <button

                                                onClick={() => {

    console.log("CLICK EDITAR");

    onEdit?.(student);

}}

                                                className="rounded-lg p-2 text-amber-500 transition hover:bg-amber-100"

                                                title="Editar"

                                            >

                                                <Pencil size={18} />

                                            </button>

                                            <button

                                                onClick={() => {

    console.log("CLICK ELIMINAR");

    onDelete?.(student);

}}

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