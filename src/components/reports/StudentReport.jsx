export default function StudentReport({

    student,

    subjects = [],

    average = 0

}) {

    if (!student) return null;

    return (

        <div className="mt-8 rounded-2xl border bg-white shadow-sm">

            <div className="border-b p-6">

                <h2 className="text-2xl font-bold text-center">

                    BOLETÍN DE CALIFICACIONES

                </h2>

                <p className="mt-2 text-center text-gray-500">

                    Colegio Público Ottakring

                </p>

            </div>

            <div className="grid grid-cols-2 gap-6 p-6">

                <div>

                    <p>

                        <strong>Nombre:</strong>

                        {" "}

                        {student.fullName}

                    </p>

                    <p>

                        <strong>Código:</strong>

                        {" "}

                        {student.code}

                    </p>

                </div>

                <div>

                    <p>

                        <strong>Sexo:</strong>

                        {" "}

                        {student.gender}

                    </p>

                    <p>

                        <strong>Estado:</strong>

                        {" "}

                        {student.status}

                    </p>

                </div>

            </div>

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead className="bg-gray-100">

                        <tr>

                            <th className="border p-3">

                                Materia

                            </th>

                            <th className="border p-3">

                                I

                            </th>

                            <th className="border p-3">

                                II

                            </th>

                            <th className="border p-3">

                                III

                            </th>

                            <th className="border p-3">

                                IV

                            </th>

                            <th className="border p-3 bg-blue-50">

                                Final

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            subjects.map(subject => (

                                <tr key={subject.id}>

                                    <td className="border p-3 font-medium">

                                        {subject.name}

                                    </td>

                                    <td className="border text-center">

                                        {subject.period1 ?? "-"}

                                    </td>

                                    <td className="border text-center">

                                        {subject.period2 ?? "-"}

                                    </td>

                                    <td className="border text-center">

                                        {subject.period3 ?? "-"}

                                    </td>

                                    <td className="border text-center">

                                        {subject.period4 ?? "-"}

                                    </td>

                                    <td className="border bg-blue-50 text-center font-bold">

                                        {subject.finalGrade ?? "-"}

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

            <div className="flex justify-end border-t p-6">

                <div className="text-right">

                    <p className="text-lg font-bold">

                        Promedio General

                    </p>

                    <p className="text-3xl font-bold text-blue-600">

                        {average}

                    </p>

                </div>

            </div>

        </div>

    );

}