import React, { useEffect, useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const slides = [
  {
    id: 1,
    title: "Air 3",
    headline: "1 Quieter. Tougher. More powerful than ever.",
    description:
      "Meet the new Air 3 – completely reengineered with a state-of-the-art Nidec motor and custom designed fan to deliver next-level durability and performance.",
    image: "https://placehold.co/600x400",
    features: [
      {
        color: "bg-yellow-400",
        title: "Even Quieter",
        text: "16% quieter at max RPM",
        stat: ["Mila Air 3", "47dB", "Mila Air", "56dB"],
      },
      {
        color: "bg-purple-400",
        title: "More Rugged",
        text: "Rated for 4.7B revolutions, the equivalent of your car running for 6.2M miles",
      },
      {
        color: "bg-green-400",
        title: "More Cowbell 🐮🔔",
        text: "New high-performance motor",
        stat: ["Mila Air 3", "460 CADR", "Mila Air", "447 CADR"],
      },
    ],
  },
  {
    id: 2,
    title: "Air Max",
    headline: "2 Cleaner Air. Smarter Tech.",
    description:
      "Introducing the Air Max – enhanced sensors, quieter performance, and unmatched filtration.",
    image: "https://placehold.co/600x400/111/fff?text=Air+Max",
    features: [],
  },
  {
    id: 3,
    title: "Air Max 2",
    headline: "3 Cleaner Air. Smarter Tech.",
    description:
      "Introducing the Air Max – enhanced sensors, quieter performance, and unmatched filtration.",
    image: "https://placehold.co/600x400/111/fff?text=Air+Max",
    features: [],
  },
];

export default function HeroSlider() {
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);
  const sliderRef = useRef(null);

  const AUTOPLAY_SPEED = 3000; // 3 seconds

  const resetProgress = () => {
    clearInterval(intervalRef.current);
    setProgress(0);
    let start = 0;
    const stepTime = 60;
    const totalSteps = AUTOPLAY_SPEED / stepTime;

    intervalRef.current = setInterval(() => {
      start += 100 / totalSteps;
      setProgress((prev) => (prev >= 100 ? 100 : start));
    }, stepTime);
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: AUTOPLAY_SPEED,
    pauseOnHover: false,
    centerMode: true,
    centerPadding: '20%',
    slidesToShow: 1,
    beforeChange: () => resetProgress(),
    responsive: [
      { breakpoint: 1024, settings: { centerPadding: '15%' } },
      { breakpoint: 768, settings: { centerPadding: '10%' } },
      { breakpoint: 640, settings: { centerPadding: '5%' } },
    ],
  };

  useEffect(() => {
    resetProgress();
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div className="relative px-4 py-16">
      <Slider {...settings} ref={sliderRef}>
        {slides.map((slide) => (
          <div key={slide.id} className="px-2">
            <div className="w-full h-[65vh] bg-[#1a1a1a] rounded-[30px] text-white flex flex-col lg:flex-row p-10 shadow-2xl overflow-hidden">
              {/* Left */}
              <div className="flex-1 z-10 space-y-6">
                <h1 className="text-4xl md:text-5xl font-extrabold">
                  {slide.headline}
                </h1>
                <p className="text-lg text-gray-300">{slide.description}</p>
                <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
                  Order Now
                </button>
              </div>

              {/* Right */}
              <div className="flex-1 relative mt-10 lg:mt-0 flex justify-center items-start">
                <h1 className="absolute text-[11rem] lg:text-[13rem] font-black text-white/10 z-0 -top-10 lg:-top-16 left-1">
                  {slide.title}
                </h1>
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="relative z-10 max-w-[90%] lg:max-w-[85%] rounded-xl"
                />
                <div className="absolute bottom-0 left-[50%] translate-x-[-50%] w-full px-4 mt-4 text-sm space-y-4 z-10">
                  {slide.features.map((feat, idx) => (
                    <div key={idx} className="text-left">
                      <p className="flex items-center gap-2 font-semibold">
                        <span
                          className={`w-2 h-2 rounded-full ${feat.color}`}
                        ></span>
                        {feat.title}
                      </p>
                      <p className="text-gray-300 text-sm mt-1">{feat.text}</p>
                      {feat.stat && (
                        <div className="mt-1 text-xs text-gray-400 space-y-1">
                          <div className="flex justify-between">
                            <span>{feat.stat[0]}</span>
                            <span>{feat.stat[1]}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>{feat.stat[2]}</span>
                            <span>{feat.stat[3]}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Progress Bar */}
      <div className="mt-6 flex justify-center">
        <div className="w-[50px] h-3 bg-gray-800 rounded-full overflow-hidden border border-white">
          <div
            className="bg-white h-full transition-all duration-75"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}