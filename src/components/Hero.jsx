import { motion } from "framer-motion";
import profileImg from "../assets/profile.png";

function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-black text-white flex items-center px-10">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-green-400 text-lg mb-4">👋 Hello, I'm</p>

          <h1 className="text-6xl font-bold mb-4 leading-tight">
            Shweta Srivastava
          </h1>

          <h2 className="text-3xl text-gray-300 mb-6">MERN Stack Developer</h2>

          <p className="text-gray-400 max-w-xl leading-8 mb-8">
            I build responsive, modern, and user-focused web applications using
            the MERN stack. Currently sharpening my full-stack development
            skills through hands-on projects and continuously exploring best
            practices in frontend and backend architecture.
          </p>

          <div className="flex gap-4">
            <button className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold transition">
              Hire Me
            </button>

            <a
              href="/ShwetaSrivastavaResume.pdf"
              download
              className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
            >
              Download CV
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{
            opacity: 1,
            y: [0, -15, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-green-500 blur-3xl opacity-20 rounded-full"></div>

            <img
              src={profileImg}
              alt="Profile"
              className="relative w-[350px] h-[350px] object-cover rounded-full border-4 border-green-400 shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
