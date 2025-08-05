import { motion } from "framer-motion";

export default function SayHelloToMilaSection() {
  return (
    <section className="w-full px-6 py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* Left - Text */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Say hello to Mila.
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Mila is the first air purifier to actually think—and care—like a human.
            She sees the air you breathe, learns your space, and quietly works behind the scenes
            so you don’t have to think about it.
          </p>
        </motion.div>

        {/* Right - Image */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
        >
          <img
            src="https://placehold.co/600x500?text=Mila"
            alt="Mila Device"
            className="w-full max-w-md mx-auto rounded-xl shadow-xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
