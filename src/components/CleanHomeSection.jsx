export default function CleanHomeSection() {
  return (
    <section className="relative w-full px-6 mt-[-60px] py-24 bg-white text-center overflow-hidden">
      {/* Optional top gradient for soft light effect */}
      <div className="absolute top-0 left-0 w-full h-40" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
          Your partner for a cleaner, <br className="hidden md:block" />
          healthier home.
        </h2>
        <p className="text-lg md:text-xl text-gray-800">
          Let’s face it, today’s air purifiers are outdated appliances
          <br className="hidden md:block" />
          wrapped in sketchy marketing. Mila is different.
        </p>
      </div>
    </section>
  );
}
