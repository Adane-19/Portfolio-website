import { motion } from 'framer-motion';
import { education } from '../data';

const Education = () => {
  return (
    <section id="education" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#B8791A]">Education</p>
          <h2 className="mt-4 text-3xl font-bold text-[#4A2E17] md:text-4xl">Academic Background</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="glass-card mx-auto max-w-5xl overflow-hidden"
        >
          <div className="grid gap-8 p-6 md:grid-cols-[1.1fr_0.9fr] md:p-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B8791A]">{education.degree}</p>
              <h3 className="mt-3 text-2xl font-bold text-[#4A2E17]">{education.institution}</h3>
              <p className="mt-2 text-[#6A5138]">{education.period}</p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-amber-200/40 bg-cream/80 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8A6B43]">CGPA</p>
                  <p className="mt-2 text-3xl font-bold text-[#4A2E17]">{education.cgpa}</p>
                </div>
                <div className="rounded-2xl border border-amber-200/40 bg-cream/80 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8A6B43]">National Exit Exam</p>
                  <p className="mt-2 text-3xl font-bold text-[#4A2E17]">{education.exitExam}</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-amber-200/40 bg-gradient-to-br from-amber-100/80 via-transparent to-orange-100/70 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8791A]">Final Project</p>
              <h4 className="mt-3 text-xl font-bold text-[#4A2E17]">{education.projectTitle}</h4>
              <p className="mt-4 text-sm leading-7 text-[#6A5138]">{education.projectDescription}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
