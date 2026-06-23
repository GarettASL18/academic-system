import {
    Users,
    ClipboardList,
    FileText,
    GraduationCap
} from "lucide-react";

import QuickActionCard from "./QuickActionCard";

export default function QuickActions() {

    return (

        <>

            <h2 className="mb-5 text-2xl font-bold text-gray-800">

                Acciones rápidas

            </h2>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

                <QuickActionCard
                    title="Registrar estudiante"
                    description="Agregar un nuevo estudiante al sistema."
                    icon={<Users size={30} />}
                />

                <QuickActionCard
                    title="Registrar notas"
                    description="Ingresar calificaciones rápidamente."
                    icon={<ClipboardList size={30} />}
                />

                <QuickActionCard
                    title="Generar reportes"
                    description="Exportar reportes académicos."
                    icon={<FileText size={30} />}
                />

                <QuickActionCard
                    title="Administrar grados"
                    description="Gestionar grados y secciones."
                    icon={<GraduationCap size={30} />}
                />

            </div>

        </>

    )

}