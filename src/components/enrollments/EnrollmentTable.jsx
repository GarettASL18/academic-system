import {
    Pencil,
    Trash2
} from "lucide-react";

export default function EnrollmentTable({

    enrollments = [],

    onEdit,

    onDelete

}) {

    return (

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

            <table className="min-w-full">

                <thead className="bg-gray-100">

                    <tr className="text-left text-sm font-semibold text-gray-700">

                        <th className="px-6 py-4">

                            Estudiante

                        </th>

                        <th className="px-6 py-4">

                            Año Escolar

                        </th>

                        <th className="px-6 py-4">

                            Grado

                        </th>

                        <th className="px-6 py-4">

                            Sección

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

                        enrollments.length === 0 ?

                        (

                            <tr>

                                <td

                                    colSpan={6}

                                    className="py-16 text-center text-gray-500"

                                >

                                    No existen matrículas registradas.

                                </td>

                            </tr>

                        )

                        :

                        (

                            enrollments.map((enrollment)=>(

                                <tr

                                    key={enrollment.id}

                                    className="border-t hover:bg-blue-50 transition"

                                >

                                    <td className="px-6 py-4">

                                        {enrollment.studentName}

                                    </td>

                                    <td className="px-6 py-4">

                                        {enrollment.schoolYearName}

                                    </td>

                                    <td className="px-6 py-4">

                                        {enrollment.gradeName}

                                    </td>

                                    <td className="px-6 py-4">

                                        {enrollment.sectionName}

                                    </td>

                                    <td className="px-6 py-4">

                                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">

                                            {enrollment.status}

                                        </span>

                                    </td>

                                    <td className="px-6 py-4">

                                        <div className="flex justify-center gap-2">

                                            <button

                                                onClick={() => onEdit(enrollment)}

                                                className="rounded-lg p-2 text-amber-500 hover:bg-amber-100"

                                            >

                                                <Pencil size={18}/>

                                            </button>

                                            <button

                                                onClick={() => onDelete(enrollment)}

                                                className="rounded-lg p-2 text-red-600 hover:bg-red-100"

                                            >

                                                <Trash2 size={18}/>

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