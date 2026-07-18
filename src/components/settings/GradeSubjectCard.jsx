import {
    BookOpen,
    Pencil,
    Trash2,
    Settings
} from "lucide-react";

export default function GradeSubjectCard({

    subject,

    onConfigure,

    onEdit,

    onDelete

}) {

    return (

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

            <div className="flex items-start justify-between">

                <div>

                    <div className="flex items-center gap-2">

                        <BookOpen
                            size={22}
                            className="text-blue-600"
                        />

                        <h2 className="text-xl font-semibold text-gray-800">

                            {subject.name}

                        </h2>

                    </div>

                    <p className="mt-3 text-sm text-gray-500">

                        Docente

                    </p>

                    <p className="font-medium text-gray-700">

                        {

                            subject.teacherName ||

                            "Sin asignar"

                        }

                    </p>

                </div>

                <span

                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        subject.status === "Activo"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                    }`}

                >

                    {subject.status}

                </span>

            </div>

            <div className="mt-6 flex items-center justify-between">

                <button

                    onClick={() => onConfigure(subject)}

                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"

                >

                    <div className="flex items-center gap-2">

                        <Settings size={16} />

                        <span>

                            Evaluación

                        </span>

                    </div>

                </button>

                <div className="flex gap-2">

                    <button

                        onClick={() => onEdit(subject)}

                        className="rounded-lg p-2 text-amber-500 transition hover:bg-amber-100"

                    >

                        <Pencil size={18} />

                    </button>

                    <button

                        onClick={() => onDelete(subject)}

                        className="rounded-lg p-2 text-red-600 transition hover:bg-red-100"

                    >

                        <Trash2 size={18} />

                    </button>

                </div>

            </div>

        </div>

    );

}