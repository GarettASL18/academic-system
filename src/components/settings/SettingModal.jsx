export default function SettingModal({

    isOpen,

    onClose,

    title,

    children,

    width = "max-w-2xl"

}) {

    if (!isOpen) return null;

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className={`w-full ${width} rounded-2xl bg-white shadow-2xl`}>

                <div className="flex items-center justify-between border-b px-6 py-5">

                    <h2 className="text-2xl font-bold text-gray-800">

                        {title}

                    </h2>

                    <button

                        onClick={onClose}

                        className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100"

                    >

                        ✕

                    </button>

                </div>

                <div className="p-6">

                    {children}

                </div>

            </div>

        </div>

    );

}