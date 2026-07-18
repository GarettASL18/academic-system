export default function TextAreaInput({

    label,

    name,

    value,

    onChange,

    placeholder = "",

    rows = 4,

    required = false

}) {

    return (

        <div className="flex flex-col gap-2">

            <label className="font-medium text-gray-700">

                {label}

            </label>

            <textarea

                name={name}

                value={value}

                onChange={onChange}

                rows={rows}

                placeholder={placeholder}

                required={required}

                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-600"

            />

        </div>

    );

}