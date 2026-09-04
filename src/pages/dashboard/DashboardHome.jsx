export default function DashboardHome() {

    return (

        <div className="p-6">

            {/* Encabezado */}

            <div className="mb-6">

                <h1 className="text-3xl font-bold text-slate-800">

                    Dashboard

                </h1>

                <p className="mt-2 text-slate-500">

                    Resumen general del Sistema de Registro Académico.

                </p>

            </div>


            {/* Bienvenida */}

            <div className="mb-7 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-blue-500 p-7 text-white shadow-lg">

                <h2 className="text-3xl font-bold">

                    Bienvenido al Sistema Académico

                </h2>

                <p className="mt-3 text-blue-100">

                    Colegio Público Ottakring

                </p>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">

                    Administra la información académica de estudiantes,
                    matrículas, calificaciones y reportes desde un solo lugar.

                </p>

            </div>


            {/* Tarjetas principales */}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">


                {/* Estudiantes */}

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">

                        👥

                    </div>

                    <h3 className="text-lg font-bold text-slate-800">

                        Estudiantes

                    </h3>

                    <p className="mt-2 text-sm leading-5 text-slate-500">

                        Registro y administración de la información
                        de los estudiantes.

                    </p>

                </div>


                {/* Matrículas */}

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-2xl">

                        📝

                    </div>

                    <h3 className="text-lg font-bold text-slate-800">

                        Matrículas

                    </h3>

                    <p className="mt-2 text-sm leading-5 text-slate-500">

                        Gestión de matrículas y asignación
                        de estudiantes a sus secciones.

                    </p>

                </div>


                {/* Calificaciones */}

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl">

                        📋

                    </div>

                    <h3 className="text-lg font-bold text-slate-800">

                        Calificaciones

                    </h3>

                    <p className="mt-2 text-sm leading-5 text-slate-500">

                        Registro y consulta de las calificaciones
                        académicas.

                    </p>

                </div>


                {/* Reportes */}

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-2xl">

                        📊

                    </div>

                    <h3 className="text-lg font-bold text-slate-800">

                        Reportes

                    </h3>

                    <p className="mt-2 text-sm leading-5 text-slate-500">

                        Generación de reportes académicos
                        para consulta y seguimiento.

                    </p>

                </div>

            </div>


            {/* Sección inferior */}

            <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3">


                {/* Estado */}

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <h2 className="text-xl font-bold text-slate-800">

                        Estado del sistema

                    </h2>


                    <div className="mt-5 flex items-center gap-3 rounded-xl bg-green-50 p-4">

                        <span className="h-3 w-3 rounded-full bg-green-500"></span>

                        <div>

                            <p className="font-semibold text-green-700">

                                Sistema operativo

                            </p>

                            <p className="text-sm text-green-600">

                                Conexión con la base de datos disponible.

                            </p>

                        </div>

                    </div>

                </div>


                {/* Información académica */}

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <h2 className="text-xl font-bold text-slate-800">

                        Gestión académica

                    </h2>


                    <p className="mt-3 text-sm leading-6 text-slate-500">

                        El sistema permite administrar los principales
                        procesos académicos de la institución.

                    </p>


                    <div className="mt-5 space-y-3 text-sm">

                        <div className="flex items-center gap-3">

                            <span className="text-blue-600">✓</span>

                            <span className="text-slate-600">

                                Registro de estudiantes

                            </span>

                        </div>


                        <div className="flex items-center gap-3">

                            <span className="text-blue-600">✓</span>

                            <span className="text-slate-600">

                                Control de matrículas

                            </span>

                        </div>


                        <div className="flex items-center gap-3">

                            <span className="text-blue-600">✓</span>

                            <span className="text-slate-600">

                                Gestión de calificaciones

                            </span>

                        </div>

                    </div>

                </div>


                {/* Sistema */}

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <h2 className="text-xl font-bold text-slate-800">

                        Sistema de Registro Académico

                    </h2>


                    <p className="mt-3 text-sm leading-6 text-slate-500">

                        Colegio Público Ottakring

                    </p>


                    <div className="mt-6 rounded-xl bg-slate-50 p-4">

                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                            Acceso

                        </p>

                        <p className="mt-1 font-semibold text-slate-700">

                            Administrador

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}