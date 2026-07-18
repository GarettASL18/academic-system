import {
    CalendarDays,
    GraduationCap,
    School,
    BookOpen,
    Users,
    UserCog,
    ClipboardList,
    ChevronRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const cards = [

    {
        title: "Años escolares",
        description: "Gestiona los períodos escolares.",
        icon: CalendarDays,
        color: "text-blue-600",
        route: "/dashboard/settings/school-years",
    },

    {
        title: "Grados",
        description: "Gestiona los grados académicos.",
        icon: GraduationCap,
        color: "text-green-600",
        route: "/dashboard/settings/grades",
    },

    {
        title: "Secciones",
        description: "Gestiona las secciones.",
        icon: School,
        color: "text-orange-600",
        route: "/dashboard/settings/sections",
    },

    {
        title: "Materias",
        description: "Gestiona las materias.",
        icon: BookOpen,
        color: "text-purple-600",
        route: "/dashboard/settings/subjects",
    },

    {
        title: "Docentes",
        description: "Gestiona los docentes.",
        icon: Users,
        color: "text-cyan-600",
        route: "/dashboard/settings/teachers",
    },

    {
        title: "Usuarios",
        description: "Gestiona los usuarios.",
        icon: UserCog,
        color: "text-red-600",
        route: "/dashboard/settings/users",
    },

    {
        title: "Sistema de evaluación",
        description: "Parciales, semestres y reglas.",
        icon: ClipboardList,
        color: "text-indigo-600",
        route: "/dashboard/settings/evaluation-systems",
    },

];

export default function Settings() {

    const navigate = useNavigate();

    return (

        <>

            <div className="mb-8">

                <h1 className="text-3xl font-bold text-gray-800">

                    Configuración

                </h1>

                <p className="mt-2 text-gray-500">

                    Administra toda la configuración del sistema.

                </p>

            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                {

                    cards.map((card) => {

                        const Icon = card.icon;

                        return (

                            <button

                                key={card.title}

                                onClick={() => navigate(card.route)}

                                className="group rounded-2xl border border-gray-200 bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl"

                            >

                                <div className="flex items-center justify-between">

                                    <div className={`rounded-xl bg-gray-100 p-3 ${card.color}`}>

                                        <Icon size={28} />

                                    </div>

                                    <ChevronRight

                                        size={22}

                                        className="text-gray-400 transition-transform duration-300 group-hover:translate-x-1"

                                    />

                                </div>

                                <h2 className="mt-5 text-xl font-semibold text-gray-800">

                                    {card.title}

                                </h2>

                                <p className="mt-2 text-sm text-gray-500">

                                    {card.description}

                                </p>

                            </button>

                        );

                    })

                }

            </div>

        </>

    );

}