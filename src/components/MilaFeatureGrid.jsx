const cards = [
  {
    title: "Your home’s health, on display.",
    text: "Mila tips you off when something isn't right and lets you know when everything is ok—in plain (and fun!) English.",
    image: "https://placehold.co/400x300?text=Sensor+Top",
  },
  {
    title: "Peace of mind, in your pocket.",
    text: "Is the air in the kids’ room ok? Has your living room been struck by the evening’s fish dinner? Check in on your home anytime, from anywhere, through Mila’s mobile app.",
    image: "https://placehold.co/400x300?text=App+UI",
  },
  {
    title: "Your air quality, demystified.",
    text: "Mila is the first purifier to deliver a comprehensive monthly home health report, revealing air trends she’s uncovered in your home and neighborhood. Airblivious? Nope, not you.",
    image: "https://placehold.co/400x300?text=Health+Chart",
  },
  {
    title: "Looking out for you and your entire crew.",
    text: "Mila is the first air purifier equipped with a carbon monoxide sensor, so you’ll know if this odorless gas might be lurking in your air.",
    image: "https://placehold.co/400x300?text=Carbon+Sensor",
  },
];

export default function MilaFeatureGrid() {
  return (
    <section className="bg-[#f7f7f7] py-16 px-16">
        <div className="relative z-10 max-w-3xl mx-auto mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
            She safeguards your home from the dangers you can’t see or smell.
            </h2>
            <p className="text-lg md:text-xl text-gray-800">
            It’s impossible to know WTF is in your air—until now.
            <br className="hidden md:block" />
            Mila’s got 8 smart sensors on the scene,
            <br className="hidden md:block" />
            and they don’t miss a thing.
            </p>
        </div>

      <div className="max-w-[60vw] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow border border-gray-200 overflow-hidden flex flex-col justify-between"
          >
            {/* Text */}
            <div className="p-6">
              <h3 className="text-lg font-bold text-black mb-3 leading-snug">
                {card.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {card.text}
              </p>
            </div>

            {/* Image */}
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-auto object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
