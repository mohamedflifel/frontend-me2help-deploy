import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ShieldCheck, Brain } from 'lucide-react';
import Navbar from '../components/Navbar';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen w-full flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 py-12 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="text-[#C4956A] flex justify-center mb-6"
          >
            <Heart size={52} fill="currentColor" />
          </motion.div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif-soft text-[#5C4A32] mb-6 leading-tight">
            Your Safe Space to<br />
            <span className="text-[#C4956A]">Be Heard</span>
          </h1>

          <p className="text-base sm:text-lg text-[#6B5B45]/70 mb-8 sm:mb-10 leading-relaxed px-2">
            me2help is your compassionate digital companion — here to listen, reflect, and guide you through every feeling, any time of day.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-4 bg-[#5C4A32] text-white rounded-full text-lg font-medium hover:bg-[#3E3020] transition-colors shadow-lg"
            >
              Start Your Journey
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 bg-white/60 text-[#5C4A32] rounded-full text-lg font-medium hover:bg-white/80 transition-colors border border-[#5C4A32]/20"
            >
              Sign In
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-10 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: <Brain size={28} />, title: 'Empathetic Responses', desc: 'Intelligent responses that truly understand your emotions.' },
            { icon: <ShieldCheck size={28} />, title: 'Private & Safe', desc: 'Your conversations are yours alone. Always confidential.' },
            { icon: <Sparkles size={28} />, title: 'Monthly Insights', desc: 'Track your emotional growth over time with summaries.' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className="glass-panel p-6 rounded-3xl text-center"
            >
              <div className="text-[#5C4A32] flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-[#5C4A32] mb-2">{feature.title}</h3>
              <p className="text-sm text-[#6B5B45]/70">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;