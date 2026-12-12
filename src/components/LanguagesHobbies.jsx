import { motion } from 'framer-motion';
import { languagesAndHobbies } from '../data';

const LanguagesHobbies = () => {
  return (
    <section id="languages-hobbies" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="section-kicker">Languages & Hobbies</p>
          <h2 className="mt-4 text-3xl font-bold text-[#4A2E17] md:text-4xl">Personal Profile</h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-6 md:p-8"
          >
            <h3 className="text-xl font-semibold text-[#4A2E17]">Languages</h3>
            <div className="mt-6 space-y-4">
              {languagesAndHobbies.languages.map((language) => (
                <div key={language.name} className="flex items-center justify-between rounded-xl border border-amber-200/40 bg-cream/80 px-4 py-3">
                  <span className="text-[#4A2E17]">{language.name}</span>
                  <span className="text-sm uppercase tracking-[0.2em] text-[#B8791A]">{language.level}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-6 md:p-8"
          >
            <h3 className="text-xl font-semibold text-[#4A2E17]">Hobbies</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {languagesAndHobbies.hobbies.map((hobby) => (
                <span key={hobby} className="rounded-full border border-amber-200/40 bg-amber-100/70 px-3 py-2 text-sm text-[#4A2E17]">
                  {hobby}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LanguagesHobbies;
