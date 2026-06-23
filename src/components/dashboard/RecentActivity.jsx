import Card from "../ui/Card";

export default function RecentActivity() {
  return (
    <Card>
      <h2 className="mb-4 text-xl font-semibold">
        Actividad reciente
      </h2>

      <div className="space-y-4">

        <div className="rounded-xl bg-gray-50 p-4">
          <p className="font-medium">
            No hay actividad registrada.
          </p>

          <span className="text-sm text-gray-500">
            Cuando se registren estudiantes o calificaciones aparecerán aquí.
          </span>
        </div>

      </div>

    </Card>
  );
}