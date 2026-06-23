export default function WelcomeBanner() {
  return (
    <div className="mb-8 rounded-2xl bg-gradient-to-r from-blue-700 to-blue-500 p-8 text-white shadow-lg">

      <h1 className="text-3xl font-bold">
        Bienvenido 👋
      </h1>

      <p className="mt-3 text-blue-100">
        Sistema de Registro Académico
      </p>

      <p className="mt-2 text-blue-200">
        Administra estudiantes, calificaciones y reportes desde un solo lugar.
      </p>

    </div>
  );
}