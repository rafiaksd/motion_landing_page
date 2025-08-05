export default function AirBreatherVideo() {
  return (
    <section className="w-full h-[80vh] relative scroll-fade">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://placehold.co/1600x900?text=Video+Placeholder')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Overlay Text */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Air breathers, rejoice.
        </h2>
        <p className="text-lg md:text-xl text-white max-w-2xl">
          Mila is on a mission to bring every family out of airblivion and into a healthier home.
        </p>
      </div>
    </section>
  );
}