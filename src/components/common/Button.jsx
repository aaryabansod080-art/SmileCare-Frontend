function Button({
  text,
  type = "button",
  onClick,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-[#0F4C81] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#0b3d66] transition duration-300 ${className}`}
    >
      {text}
    </button>
  );
}

export default Button;