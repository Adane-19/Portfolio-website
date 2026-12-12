import { motion } from 'framer-motion';
import { FaDownload, FaArrowRight } from 'react-icons/fa';
import { personalInfo, profileImage } from '../data';
import useTypewriter from '../hooks/useTypewriter';

const Hero = () => {
  const typedRole = useTypewriter(personalInfo.titles, 110, 1200);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden border-b border-white/10 py-14">
      <div className="container mx-auto grid items-center gap-12 px-6 md:px-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="space-y-7"
        >
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#f05b56]">{personalInfo.greeting}</p>
          <h1 className="text-5xl font-black leading-[0.92] tracking-[-0.05em] text-white md:text-7xl xl:text-8xl">
            {personalInfo.name}
          </h1>

          <div className="inline-flex flex-wrap items-center gap-3 text-xl font-medium text-[#a6a2a0] md:text-2xl">
            <span className="text-[#a6a2a0]">I&apos;m a</span>
            <span className="text-gradient">{typedRole}</span>
            <span className="inline-block h-6 w-1 animate-cursor bg-[#f05b56]" />
          </div>

          <p className="max-w-xl text-base leading-8 text-[#aaa7a4] md:text-lg">{personalInfo.summary}</p>

          <div className="flex flex-col gap-4 pt-2 sm:flex-row">
            <a
              href={personalInfo.cvUrl}
              download
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f05b56] px-6 py-3 text-sm font-bold text-white transition hover:scale-[1.02] hover:bg-[#ff6b66]"
            >
              <FaDownload /> Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition hover:border-[#f05b56]"
            >
              Contact Me <FaArrowRight className="text-sm" />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
        >
          {/* Animated bordered photo implementation: a morphing warm blob backdrop, a soft gold outline ring, and the photo layer on top */}
          <div className="hero-portrait group">
            <motion.div
              className="hero-blob"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
            <motion.div
              className="hero-outline"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            />
            <motion.img
              src={profileImage}
              alt="Adane Dessie portrait"
              className="hero-photo"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
