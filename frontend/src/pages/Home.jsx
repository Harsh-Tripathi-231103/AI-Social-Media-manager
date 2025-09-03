import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
  FaTiktok,
  FaPinterest,
  FaYoutube,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-black text-gray-200 font-sans overflow-x-hidden">
      {/* ================= Navbar ================= */}
      <header className="fixed top-0 w-full bg-black/70 backdrop-blur-md border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-cyan-400">
            SocialSphere
          </Link>
          <nav className="hidden md:flex gap-8 text-gray-300">
            <Link to="/features" className="hover:text-cyan-400 transition">
              Features
            </Link>
            <Link to="/pricing" className="hover:text-cyan-400 transition">
              Pricing
            </Link>
            <Link to="/integrations" className="hover:text-cyan-400 transition">
              Integrations
            </Link>
            <Link to="/socialai" className="hover:text-cyan-400 transition">
              Blog
            </Link>
          </nav>
          <Link
            to="/register"
            className="px-5 py-2 bg-cyan-400 text-black font-semibold rounded-lg hover:bg-cyan-300 transition"
          >
            New User
          </Link>
        </div>
      </header>

      {/* ================= Hero Section ================= */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
        {/* Futuristic Background Animation */}
        <div className="absolute inset-0 flex justify-center items-center opacity-30">
          <motion.svg
            viewBox="0 0 600 600"
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Polygon mesh */}
            <motion.polygon
              points="300,50 400,150 350,300 250,300 200,150"
              stroke="#22d3ee"
              strokeWidth="2"
              fill="none"
              strokeDasharray="10 5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "mirror",
              }}
            />

            {/* Circular face core */}
            <motion.circle
              cx="300"
              cy="250"
              r="40"
              stroke="#22d3ee"
              strokeWidth="2"
              fill="none"
              strokeDasharray="5 5"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />

            {/* Scanning laser line */}
            <motion.line
              x1="0"
              y1="250"
              x2="600"
              y2="250"
              stroke="#22d3ee"
              strokeWidth="1"
              initial={{ x: -600, opacity: 0.3 }}
              animate={{ x: 600, opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.svg>
        </div>
<br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-5xl px-6 relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Social Media Simplified
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10">
            Create, schedule, and optimize your online presence in minutes with
            our AI-powered platform.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="px-8 py-3 bg-cyan-400 text-black rounded-lg font-semibold hover:bg-cyan-300 transition"
              >
                Get Started
              </motion.button>
            </Link>
            <Link to="/login">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="px-8 py-3 bg-transparent border border-cyan-400 text-cyan-400 rounded-lg font-semibold hover:bg-cyan-400/20 transition"
              >
                Login
              </motion.button>
            </Link>
          </div>
        </motion.div>

        
      </section>

      {/* ================= What do you get Section ================= */}
      <section className="min-h-screen flex items-center bg-gradient-to-b from-gray-900 to-black text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto px-6"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            What do you get?
          </h2>
          <div className="grid md:grid-cols-2 gap-12 text-left">
            {[
              "Brand Summary",
              "Content Calendar",
              "Copy",
              "Creative",
              "24x7 Creative Solutions",
              "Analytics",
            ].map((title, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="flex gap-6 items-start"
              >
                <span className="text-3xl font-bold text-cyan-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{title}</h3>
                  <p className="text-gray-400">
                    Short description about {title} feature goes here to explain
                    its value.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ================= Co-Pilot Section ================= */}
      <section className="min-h-screen flex items-center bg-gradient-to-b from-gray-900 to-black text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto px-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            SocialSphere <span className="text-cyan-400">Co-Pilot</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Brand Guidelines",
              "Platform Mandates",
              "Content Strategy",
              "Content Creation",
              "Calendar Scheduling",
              "Analytics & Reporting",
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-white/5 border border-white/10 rounded-lg hover:shadow-lg transition"
              >
                <h3 className="text-lg font-semibold mb-2">{item}</h3>
                <p className="text-gray-400">Brief description about {item}.</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

     {/* ================= Pricing CTA Section ================= */}
<section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-900 to-black px-6">
  <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">
    {/* Left Column - CTA */}
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="text-center md:text-left"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-cyan-400">
        Supercharge your Social Media
      </h2>
      <p className="text-lg text-white/80 mt-6 mb-8">
        Get your free trial, pay later
      </p>
      <Link
        to="/register"
        className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
      >
        Register Here
      </Link>
    </motion.div>

    {/* Right Column - Contact Form */}
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="bg-white/5 border border-white/10 rounded-xl p-8 shadow-lg"
    >
      <h3 className="text-2xl font-semibold text-cyan-400 mb-6">
        Contact Us
      </h3>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />
        <textarea
          placeholder="Your Message"
          rows="4"
          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        ></textarea>
        <button
          type="submit"
          className="w-full px-6 py-3 bg-cyan-400 text-black font-semibold rounded-lg hover:bg-cyan-300 transition"
        >
          Send Message
        </button>
      </form>
    </motion.div>
  </div>
</section>


      {/* ================= Footer ================= */}
      <footer className="py-12 bg-black border-t border-white/10 text-center">
      
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-gray-400">
          <div>
            <h3 className="text-cyan-400 font-bold text-xl mb-4">
              SocialSphere
            </h3>
            <p>Manage all your social presence in one place.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/integrations" className="hover:text-cyan-400">
                  Integrations
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-cyan-400">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-cyan-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cyan-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Features</h4>
            <ul className="space-y-2">
              <li>AI Content Generation</li>
              <li>Scheduling</li>
              <li>Analytics</li>
              <li>Social Media Auditing</li>
              <li>Calendar Management</li>
            </ul>
          </div>
        </div>
         {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-16 max-w-5xl mx-auto relative z-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Seamless Integrations
          </h2>
          <div className="flex flex-wrap justify-center gap-12 text-5xl text-gray-500">
            {[
              FaFacebook,
              FaInstagram,
              FaLinkedin,
              FaTwitter,
              FaTiktok,
              FaPinterest,
              FaYoutube,
            ].map((Icon, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 2, color: "#22d3ee" }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <Icon />
              </motion.div>
            ))}
          </div>
        </motion.div>
        <div className="mt-8 text-sm text-gray-500">
          © {new Date().getFullYear()} SocialSphere. All rights reserved.
        </div>
       
      </footer>
    </div>
  );
}
