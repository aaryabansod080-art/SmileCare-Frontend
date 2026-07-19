function Card({ title, description, icon }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-2 transition duration-300">

      <div className="text-5xl text-[#0F4C81] mb-5">
        {icon}
      </div>

      <h3 className="text-2xl font-bold text-gray-900 mb-4">
        {title}
      </h3>

      <p className="text-gray-600 leading-7">
        {description}
      </p>

    </div>
  );
}

export default Card;