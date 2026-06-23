export default function TextArea({

    label,

    ...props

}) {

    return (

        <div>

            <label className="mb-2 block text-sm font-medium text-gray-700">

                {label}

            </label>

            <textarea

                {...props}

                rows="4"

                className="
                    w-full
                    rounded-xl
                    border
                    border-gray-300
                    px-4
                    py-3
                    outline-none
                    transition
                    resize-none
                    focus:border-blue-600
                    focus:ring-2
                    focus:ring-blue-200
                "

            />

        </div>

    )

}