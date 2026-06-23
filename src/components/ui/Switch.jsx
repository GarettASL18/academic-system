export default function Switch({
  label,
  checked,
  onChange,
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer">

      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-5 w-5 accent-blue-700"
      />

      <span className="text-gray-700">
        {label}
      </span>

    </label>
  );
}