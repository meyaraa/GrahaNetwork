export default function Button({
  children,
  variant = "primary",
}) {
  const variants = {
    primary:
      "bg-red-600 hover:bg-red-700 text-white",

    secondary:
      "bg-white/5 border border-white/10 text-white",
  };

  return (
    <button
      className={`
        px-8 py-4 rounded-full
        font-semibold
        transition-all
        ${variants[variant]}
      `}
    >
      {children}
    </button>
  );
}