import { motion } from 'framer-motion';
import { skills } from '../data';

const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="section-kicker">Skills</p>
          <h2 className="mt-4 text-3xl font-bold text-[#4A2E17] md:text-4xl">Technical Expertise</h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.08 },
            },
          }}
          className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="card-hover glass-card p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <skill.icon className={`text-2xl ${skill.color}`} />
                  <h3 className="text-lg font-semibold text-[#4A2E17]">{skill.name}</h3>
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#8A6B43]">{skill.level}</span>
              </div>

              <p className="mt-4 text-sm leading-7 text-[#6A5138]">{skill.description}</p>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-amber-100/50">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#B8791A] via-[#D9B57C] to-[#F8E4C3]"
                  style={{ width: skill.level === 'Advanced' ? '88%' : '72%' }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
