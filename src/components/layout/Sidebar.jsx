import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  UserCheck,
  ClipboardList,
  FileText,
  Settings,
  LogOut,
  GraduationCap,
} from "lucide-react";

import { signOut } from "firebase/auth";

import { auth } from "../../firebase/config";


const menuItems = [

  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },

  {
    title: "Estudiantes",
    path: "/dashboard/students",
    icon: Users,
  },

  {
    title: "Matriculas",
    path: "/dashboard/enrollments",
    icon: UserCheck,
  },

  {
    title: "Calificaciones",
    path: "/dashboard/grades",
    icon: ClipboardList,
  },

  {
    title: "Reportes",
    path: "/dashboard/reports",
    icon: FileText,
  },

  {
    title: "Configuración",
    path: "/dashboard/settings",
    icon: Settings,
  },

];


export default function Sidebar() {

  const navigate = useNavigate();


  async function handleLogout() {

    try {

      await signOut(auth);

      navigate("/");

    } catch (error) {

      console.error("Error al cerrar sesión:", error);

    }

  }


  return (

    <aside className="w-64 bg-blue-900 text-white flex flex-col shadow-lg">


      {/* Logo */}

      <div className="flex items-center gap-3 p-6 border-b border-blue-800">

        <GraduationCap size={32} />

        <div>

          <h1 className="font-bold text-lg">

            Sistema

          </h1>

          <p className="text-sm text-blue-200">

            Registro Académico

          </p>

        </div>

      </div>


      {/* Menú */}

      <nav className="flex-1 px-4 py-6">

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (

            <NavLink

              key={item.path}

              to={item.path}

              end={item.path === "/dashboard"}

              className={({ isActive }) =>

                `flex items-center gap-3 rounded-lg px-4 py-3 mb-2 transition-all duration-200

                ${

                  isActive

                    ? "bg-white text-blue-900 font-semibold"

                    : "hover:bg-blue-800"

                }`

              }

            >

              <Icon size={20} />

              <span>{item.title}</span>

            </NavLink>

          );

        })}

      </nav>


      {/* Footer */}

      <div className="border-t border-blue-800 p-4">

        <button

          onClick={handleLogout}

          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 hover:bg-blue-800 transition"

        >

          <LogOut size={20} />

          <span>Cerrar sesión</span>

        </button>

      </div>


    </aside>

  );

}