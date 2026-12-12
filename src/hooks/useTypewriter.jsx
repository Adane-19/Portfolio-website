import { useEffect, useState } from 'react';

const useTypewriter = (words, typingSpeed = 120, pauseTime = 1200) => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typeSpeed, setTypeSpeed] = useState(typingSpeed);

  useEffect(() => {
    if (!words || words.length === 0) return;
    const current = wordIndex % words.length;
    const fullText = String(words[current] ?? '');

    const timeout = setTimeout(() => {
      setText((prev) => {
        const nextText = isDeleting
          ? fullText.substring(0, prev.length - 1)
          : fullText.substring(0, prev.length + 1);
        return nextText;
      });

      if (!isDeleting && text === fullText) {
        setIsDeleting(true);
        setTypeSpeed(pauseTime);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setWordIndex((prev) => prev + 1);
        setTypeSpeed(typingSpeed);
      } else {
        setTypeSpeed(isDeleting ? typingSpeed / 1.5 : typingSpeed);
      }
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, typeSpeed, wordIndex, pauseTime, typingSpeed, words]);

  return text;
};

export default useTypewriter;
