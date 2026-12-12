import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import { personalInfo, socialLinks } from '../data';

const contactDetails = [
  { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, icon: FaEnvelope },
  { label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s+/g, '')}`, icon: FaPhoneAlt },
  { label: 'Location', value: personalInfo.location, href: '#', icon: FaMapMarkerAlt },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (isSubmitted) setIsSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const subject = encodeURIComponent(`Portfolio contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setErrors({});
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="section-kicker">Contact</p>
          <h2 className="mt-4 text-3xl font-bold text-[#4A2E17] md:text-4xl">Let’s Connect</h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-7 md:p-8"
          >
            <p className="text-lg leading-8 text-[#6A5138]">
              I am actively seeking entry-level opportunities in software development, IT support, systems analysis, and networking. I would be glad to connect for internships, collaborations, or roles that fit my skills and growth.
            </p>

            <div className="mt-8 space-y-5">
              {contactDetails.map(({ label, value, href, icon: Icon }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-[#B8791A] shadow-sm shadow-amber-200/50">
                    <Icon />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#8A6B43]">{label}</p>
                    <a href={href} className="mt-1 block text-base text-[#4A2E17] transition hover:text-[#B8791A]">
                      {value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex gap-4">
              {socialLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-200/60 bg-white text-[#4A2E17] transition hover:bg-[#B8791A] hover:text-amber-100"
                >
                  <item.icon />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-6 md:p-8"
          >
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-[#6A5138]">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-amber-200/60 bg-white/90 px-4 py-3 text-[#4A2E17] outline-none transition focus:border-[#B8791A]"
                />
                {errors.name && <p className="mt-2 text-sm text-red-500">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#6A5138]">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  className="w-full rounded-2xl border border-amber-200/60 bg-white/90 px-4 py-3 text-[#4A2E17] outline-none transition focus:border-[#B8791A]"
                />
                {errors.email && <p className="mt-2 text-sm text-red-500">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-[#6A5138]">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-2xl border border-amber-200/60 bg-white/90 px-4 py-3 text-[#4A2E17] outline-none transition focus:border-[#B8791A]"
                />
                {errors.message && <p className="mt-2 text-sm text-red-500">{errors.message}</p>}
              </div>

              {isSubmitted && (
                <div className="flex items-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-100 px-3 py-2 text-sm text-emerald-700">
                  <FaCheckCircle />
                  Message sent successfully. Your email client will open to deliver it.
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#4A2E17] px-6 py-3 text-sm font-semibold text-amber-100 shadow-lg shadow-amber-200/30 transition hover:scale-[1.02] hover:bg-[#3B2412]"
              >
                <FaPaperPlane className="text-sm" /> Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
