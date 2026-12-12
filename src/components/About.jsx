import { motion } from 'framer-motion';
import { personalInfo, quickStats } from '../data';

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-5xl"
        >
          <p className="section-kicker">About</p>
          <h2 className="mt-4 text-3xl font-bold text-[#4A2E17] md:text-4xl">Profile Overview</h2>

          <div className="glass-card mt-8 overflow-hidden p-6 md:p-10">
            <p className="text-base leading-8 text-[#6A5138] md:text-lg">{personalInfo.bio}</p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {quickStats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-amber-200/50 bg-white/80 p-6 text-center">
                  <div className="text-3xl font-bold text-[#B8791A]">{stat.value}</div>
                  <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#8A6B43]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
