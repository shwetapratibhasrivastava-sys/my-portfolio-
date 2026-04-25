import { Mail, Phone, MapPin } from "lucide-react";

function Contact() {
  return (
    <section className="py-24 px-6 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">

        {/* LEFT CONTENT */}
        <div>
          <p className="text-green-400 font-medium mb-3">Get In Touch</p>

          <h2 className="text-5xl font-bold mb-6 leading-tight">
            Let’s Build Something Great Together
          </h2>

          <p className="text-gray-400 leading-8 mb-8">
            Whether you have a project idea, internship opportunity, or just want
            to connect, feel free to reach out. I'm always open to discussing
            development, collaboration, and learning opportunities.
          </p>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Mail className="text-green-400" />
              <span>your.email@example.com</span>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-green-400" />
              <span>+91 XXXXX XXXXX</span>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-green-400" />
              <span>Lucknow, India</span>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <form className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-4 outline-none focus:border-green-400 transition"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-4 outline-none focus:border-green-400 transition"
          />

          <input
            type="text"
            placeholder="Subject"
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-4 outline-none focus:border-green-400 transition"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-4 outline-none focus:border-green-400 transition resize-none"
          ></textarea>

          <button className="w-full bg-green-500 hover:bg-green-600 py-4 rounded-lg font-semibold transition">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;