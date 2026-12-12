import { FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-amber-200/30 bg-cream/90 py-6">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 text-sm text-[#6A5138] md:flex-row md:px-12">
        <p>© {new Date().getFullYear()} Adane Dessie. All rights reserved.</p>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-white px-4 py-2 text-[#4A2E17] transition hover:border-[#B8791A] hover:bg-amber-100 hover:text-[#4A2E17]"
        >
          <FaArrowUp className="text-xs" />
          Back to top
        </button>
      </div>
    </footer>
  );
};

export default Footer;
