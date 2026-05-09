import { motion } from "framer-motion";

function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#0B1120] px-8">
      <div className="max-w-6xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-bold leading-tight"
        >
          Premium IT Consulting
          <span className="text-blue-500"> Solutions</span>
        </motion.h1>

        <p className="text-gray-400 text-xl mt-6 leading-relaxed">
          We build scalable enterprise software, AI systems,
          cloud solutions, and modern digital products.
        </p>
      </div>
    </section>
  );
}

export default HeroSection;
