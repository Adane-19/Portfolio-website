const motivationOptions = [
  {
    phrases: ['Continuous Learning', 'Secure Architecture', 'Resilient Code', 'Building the Future of Tech'],
    separator: '•',
    accessibleText: 'Continuous Learning. Secure Architecture. Resilient Code. Building the Future of Tech.',
  },
  {
    phrases: ['Driven by curiosity.', 'Powered by continuous learning.', 'Focused on building secure, scalable technology.'],
    separator: '',
    accessibleText: 'Driven by curiosity. Powered by continuous learning. Focused on building secure, scalable technology.',
  },
  {
    phrases: ['Learn Fast', 'Code Clean', 'Secure Everything'],
    separator: '•',
    accessibleText: 'Learn Fast. Code Clean. Secure Everything.',
  },
  {
    phrases: ['Exploring New Tech', 'Hardening Systems', 'Engineering Impactful Software'],
    separator: '•',
    accessibleText: 'Exploring New Tech. Hardening Systems. Engineering Impactful Software.',
  },
];

const renderPhraseGroup = (phrases, separator, key) => (
  <div className="motivation-ticker__group" aria-hidden="true" key={key}>
    {phrases.map((phrase, index) => (
      <span className="motivation-ticker__phrase" key={phrase}>
        {index > 0 && separator && <span className="motivation-ticker__dot">{separator}</span>}
        {phrase}
      </span>
    ))}
  </div>
);

export const createMotivationTicker = (optionIndex) => {
  const option = motivationOptions[optionIndex % motivationOptions.length];

  return (
    <div className="motivation-ticker" key={`motivation-${optionIndex}`}>
      <p className="sr-only">{option.accessibleText}</p>
      <div className="motivation-ticker__track" aria-hidden="true">
        {renderPhraseGroup(option.phrases, option.separator, 'first')}
        {renderPhraseGroup(option.phrases, option.separator, 'second')}
      </div>
    </div>
  );
};
