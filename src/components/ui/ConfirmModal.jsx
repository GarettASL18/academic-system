export default function ConfirmModal({

  isOpen,

  title,

  message,

  confirmText = "Eliminar",

  cancelText = "Cancelar",

  onConfirm,

  onCancel,

  loading = false,

  danger = true,

}) {

  if (!isOpen) return null;

  return (

    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">

      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl animate-fadeIn">

        <div className="border-b px-6 py-5">

          <h2 className="text-xl font-bold text-gray-800">

            {title}

          </h2>

        </div>

        <div className="px-6 py-5">

          <p className="text-gray-600">

            {message}

          </p>

        </div>

        <div className="flex justify-end gap-3 border-t px-6 py-4">

          <button

            type="button"

            onClick={onCancel}

            className="rounded-lg border border-gray-300 px-5 py-2 transition hover:bg-gray-100"

          >

            {cancelText}

          </button>

          <button

            type="button"

            disabled={loading}

            onClick={onConfirm}

            className={`rounded-lg px-5 py-2 font-medium text-white transition ${
              danger
                ? "bg-red-600 hover:bg-red-700"
                : "bg-blue-600 hover:bg-blue-700"
            }`}

          >

            {loading ? "Procesando..." : confirmText}

          </button>

        </div>

      </div>

    </div>

  );

}