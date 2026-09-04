import { useEffect, useState } from "react";

import {
    onAuthStateChanged
} from "firebase/auth";

import {
    auth
} from "../../firebase/config";

import {
    logout
} from "../../firebase/auth";

import {
    useNavigate
} from "react-router-dom";


export default function Users() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const [loggingOut, setLoggingOut] = useState(false);


    useEffect(() => {

        const unsubscribe = onAuthStateChanged(

            auth,

            (currentUser) => {

                setUser(currentUser);

                setLoading(false);

            }

        );


        return () => unsubscribe();

    }, []);


    async function handleLogout() {

        try {

            setLoggingOut(true);

            await logout();

            navigate("/", {
                replace: true
            });

        }

        catch (error) {

            console.error(
                "Error al cerrar sesión:",
                error
            );

            setLoggingOut(false);

        }

    }


    if (loading) {

        return (

            <div className="p-6">

                <h1 className="text-3xl font-bold text-slate-800">

                    Usuarios

                </h1>

                <p className="mt-4 text-slate-500">

                    Cargando información...

                </p>

            </div>

        );

    }


    return (

        <div className="p-6">

            {/* Encabezado */}

            <div className="mb-8">

                <h1 className="text-3xl font-bold text-slate-800">

                    Usuarios

                </h1>

                <p className="mt-2 text-slate-500">

                    Administración de la cuenta de acceso al sistema.

                </p>

            </div>


            {/* Tarjeta del usuario */}

            <div className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">


                <div className="flex items-center gap-4 border-b border-slate-100 pb-6">

                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">

                        <span className="text-xl font-bold text-blue-700">

                            {user?.email
                                ? user.email
                                    .charAt(0)
                                    .toUpperCase()
                                : "U"}

                        </span>

                    </div>


                    <div>

                        <h2 className="text-xl font-bold text-slate-800">

                            Administrador

                        </h2>

                        <p className="text-sm text-slate-500">

                            Usuario del sistema académico

                        </p>

                    </div>

                </div>


                {/* Información */}

                <div className="space-y-5 py-6">


                    <div>

                        <p className="text-sm font-medium text-slate-500">

                            Correo electrónico

                        </p>

                        <p className="mt-1 text-base font-semibold text-slate-800">

                            {user?.email || "No disponible"}

                        </p>

                    </div>


                    <div>

                        <p className="text-sm font-medium text-slate-500">

                            Estado de la cuenta

                        </p>

                        <div className="mt-2 flex items-center gap-2">

                            <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>

                            <span className="font-medium text-green-600">

                                Sesión activa

                            </span>

                        </div>

                    </div>


                    <div>

                        <p className="text-sm font-medium text-slate-500">

                            Rol

                        </p>

                        <p className="mt-1 text-base font-semibold text-slate-800">

                            Administrador

                        </p>

                    </div>

                </div>


                {/* Cerrar sesión */}

                <div className="border-t border-slate-100 pt-6">

                    <button

                        onClick={handleLogout}

                        disabled={loggingOut}

                        className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"

                    >

                        {loggingOut

                            ? "Cerrando sesión..."

                            : "Cerrar sesión"

                        }

                    </button>

                </div>


            </div>

        </div>

    );

}