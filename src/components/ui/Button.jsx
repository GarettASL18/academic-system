export default function Button({
  children,
  type = "button",
  variant = "primary",
  ...props
}) {

  const styles = {
    primary:
      "bg-blue-700 hover:bg-blue-800 text-white",

    secondary:
      "bg-gray-200 hover:bg-gray-300 text-gray-800",

    danger:
      "bg-red-600 hover:bg-red-700 text-white",
  };

  return (

    <button
      type={type}
      className={`
        rounded-xl
        px-5
        py-3
        font-medium
        transition-all
        duration-300
        ${styles[variant]}
      `}
      {...props}
    >

      {children}

    </button>

  );

}