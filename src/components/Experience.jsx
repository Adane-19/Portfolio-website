import { motion } from 'framer-motion';
import { experience } from '../data';

const Experience = () => {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#B8791A]">Experience</p>
          <h2 className="mt-4 text-3xl font-bold text-[#4A2E17] md:text-4xl">Professional Experience</h2>
        </motion.div>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-[#B8791A] via-[#D9B57C] to-transparent md:left-1/2" />

          <div className="space-y-10">
            {experience.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40, y: 16 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative flex items-center"
              >
                <div className="absolute left-4 top-6 h-4 w-4 rounded-full border-4 border-[#FBF3E9] bg-amber-200 shadow-[0_0_24px_rgba(184,121,26,0.25)] md:left-1/2 md:-translate-x-1/2" />

                <div className={`ml-14 w-full md:w-1/2 ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  <div className="glass-card p-6 md:p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8791A]">{item.period}</p>
                    <h3 className="mt-3 text-xl font-semibold text-[#4A2E17]">{item.role}</h3>
                    <p className="mt-2 text-sm font-medium text-[#6A5138]">{item.company}</p>
                    <p className="mt-1 text-sm text-[#8A6B43]">{item.location}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-6 text-[#6A5138]">
                      {item.points.map((point) => (
                        <li key={point} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-200" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
