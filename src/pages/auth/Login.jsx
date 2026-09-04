import { useEffect, useState } from "react";

import {
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    LogIn
} from "lucide-react";

import {
    useNavigate
} from "react-router-dom";

import {
    onAuthStateChanged
} from "firebase/auth";

import {
    auth
} from "../../firebase/config";

import {
    login
} from "../../firebase/auth";


export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    /*
     * Si el usuario ya inició sesión,
     * lo enviamos directamente al Dashboard.
     */

    useEffect(() => {

        const unsubscribe = onAuthStateChanged(

            auth,

            (user) => {

                if (user) {

                    navigate("/dashboard", {
                        replace: true
                    });

                }

            }

        );

        return () => unsubscribe();

    }, [navigate]);


    async function handleSubmit(e) {

        e.preventDefault();

        setError("");


        if (!email.trim() || !password) {

            setError(
                "Ingrese su correo electrónico y contraseña."
            );

            return;

        }


        try {

            setLoading(true);


            await login(

                email.trim(),

                password

            );


            navigate("/dashboard", {
                replace: true
            });


        }

        catch (error) {

            console.error(
                "Error de inicio de sesión:",
                error
            );


            switch (error.code) {

                case "auth/invalid-credential":

                case "auth/wrong-password":

                case "auth/user-not-found":

                    setError(
                        "El correo o la contraseña son incorrectos."
                    );

                    break;


                case "auth/invalid-email":

                    setError(
                        "El correo electrónico no es válido."
                    );

                    break;


                case "auth/too-many-requests":

                    setError(
                        "Demasiados intentos. Espere unos minutos e inténtelo nuevamente."
                    );

                    break;


                case "auth/network-request-failed":

                    setError(
                        "No se pudo conectar con Firebase. Verifique su conexión a Internet."
                    );

                    break;


                default:

                    setError(
                        "No fue posible iniciar sesión. Inténtelo nuevamente."
                    );

            }

        }

        finally {

            setLoading(false);

        }

    }


    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

            <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">

                <div className="grid min-h-[600px] md:grid-cols-2">


                    {/* =======================================
                        LADO DEL COLEGIO
                    ======================================== */}

                    <div className="relative hidden md:flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 p-10 text-white">

                        {/* Decoraciones */}

                        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />

                        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/10" />


                        <div className="relative z-10 flex flex-col items-center text-center">


                            <div className="mb-7 flex h-52 w-52 items-center justify-center rounded-full bg-white p-5 shadow-xl">

                                <img
                                    src="/logo-ottakring.png"
                                    alt="Logo del Colegio Público Ottakring"
                                    className="h-full w-full object-contain"
                                />

                            </div>


                            <h1 className="text-3xl font-bold">

                                Colegio Público Ottakring

                            </h1>


                            <div className="mt-3 h-1 w-20 rounded-full bg-white/80" />


                            <p className="mt-5 max-w-sm text-lg text-blue-100">

                                Sistema de Gestión Académica

                            </p>


                            <p className="mt-3 max-w-md text-sm leading-6 text-blue-100/80">

                                Administración académica,
                                estudiantes, matrículas,
                                calificaciones y reportes.

                            </p>

                        </div>

                    </div>


                    {/* =======================================
                        FORMULARIO DE LOGIN
                    ======================================== */}

                    <div className="flex items-center justify-center p-6 sm:p-10">

                        <div className="w-full max-w-md">


                            {/* Logo móvil */}

                            <div className="mb-8 flex flex-col items-center md:hidden">

                                <div className="mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-white p-3 shadow-lg">

                                    <img
                                        src="/logo-ottakring.png"
                                        alt="Colegio Público Ottakring"
                                        className="h-full w-full object-contain"
                                    />

                                </div>


                                <h1 className="text-center text-2xl font-bold text-slate-800">

                                    Colegio Público Ottakring

                                </h1>

                            </div>


                            {/* Encabezado */}

                            <div className="mb-8">

                                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">

                                    <LockKeyhole
                                        size={25}
                                    />

                                </div>


                                <h2 className="text-3xl font-bold text-slate-800">

                                    Bienvenido

                                </h2>


                                <p className="mt-2 text-slate-500">

                                    Inicie sesión para acceder
                                    al sistema académico.

                                </p>

                            </div>


                            {/* Error */}

                            {error && (

                                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

                                    {error}

                                </div>

                            )}


                            {/* Formulario */}

                            <form
                                onSubmit={handleSubmit}
                                className="space-y-5"
                            >


                                {/* Correo */}

                                <div>

                                    <label className="mb-2 block text-sm font-semibold text-slate-700">

                                        Correo electrónico

                                    </label>


                                    <div className="relative">

                                        <Mail
                                            size={20}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />


                                        <input

                                            type="email"

                                            value={email}

                                            onChange={(e) =>
                                                setEmail(e.target.value)
                                            }

                                            placeholder="usuario@correo.com"

                                            autoComplete="email"

                                            disabled={loading}

                                            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3.5 pl-12 pr-4 text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"

                                        />

                                    </div>

                                </div>


                                {/* Contraseña */}

                                <div>

                                    <label className="mb-2 block text-sm font-semibold text-slate-700">

                                        Contraseña

                                    </label>


                                    <div className="relative">

                                        <LockKeyhole
                                            size={20}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />


                                        <input

                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }

                                            value={password}

                                            onChange={(e) =>
                                                setPassword(e.target.value)
                                            }

                                            placeholder="Ingrese su contraseña"

                                            autoComplete="current-password"

                                            disabled={loading}

                                            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3.5 pl-12 pr-12 text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"

                                        />


                                        <button

                                            type="button"

                                            onClick={() =>
                                                setShowPassword(
                                                    !showPassword
                                                )
                                            }

                                            disabled={loading}

                                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"

                                            aria-label={
                                                showPassword
                                                    ? "Ocultar contraseña"
                                                    : "Mostrar contraseña"
                                            }

                                        >

                                            {

                                                showPassword

                                                    ? (
                                                        <EyeOff
                                                            size={20}
                                                        />
                                                    )

                                                    : (
                                                        <Eye
                                                            size={20}
                                                        />
                                                    )

                                            }

                                        </button>

                                    </div>

                                </div>


                                {/* Botón */}

                                <button

                                    type="submit"

                                    disabled={loading}

                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 hover:shadow-blue-600/30 disabled:cursor-not-allowed disabled:opacity-60"

                                >

                                    {

                                        loading

                                            ? (

                                                <>
                                                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                                                    Iniciando sesión...

                                                </>

                                            )

                                            : (

                                                <>
                                                    <LogIn
                                                        size={20}
                                                    />

                                                    Iniciar sesión

                                                </>

                                            )

                                    }

                                </button>

                            </form>


                            {/* Pie */}

                            <div className="mt-8 border-t border-slate-200 pt-6 text-center">

                                <p className="text-xs text-slate-400">

                                    Sistema de Gestión Académica

                                </p>

                                <p className="mt-1 text-xs text-slate-400">

                                    Colegio Público Ottakring

                                </p>

                            </div>


                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}