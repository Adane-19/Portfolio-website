import {
  FaGithub,
  FaJava,
  FaJs,
  FaLinkedin,
  FaPython,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
} from 'react-icons/fa';
import { SiFlutter, SiDart, SiMysql } from 'react-icons/si';

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Skills', href: '#skills' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Contact', href: '#contact' },
];

export const personalInfo = {
  name: 'Adane Dessie',
  title: 'Computer Science Graduate',
  location: 'Addis Ababa, Ethiopia',
  email: 'adanedessie19@gmail.com',
  phone: '+251 929 572 528',
  cvUrl: publicAsset('Adane_Dessie_CV.pdf'),
  greeting: "Hi, I'm",
  titles: ['Full-Stack Developer', 'Problem Solver', 'Networking & Security Expert'],
  summary:
    'Computer Science graduate from the University of Gondar seeking an entry-level role in software development, IT support, systems analysis, or networking. Strong leader, effective problem solver, and hardworking team player.',
  bio:
    'I am a Computer Science graduate with a passion for building practical digital solutions and learning through real-world problem solving. My academic and internship experience has strengthened my skills in software development, systems thinking, and IT support while helping me grow into a dependable teammate and emerging professional.',
};

export const quickStats = [
  { label: 'CGPA', value: '3.76' },
  { label: 'Certificates', value: '3+' },
  { label: 'Projects', value: '4+' },
  { label: 'Languages', value: '2' },
];

export const experience = [
  {
    id: 1,
    role: 'Internship',
    company: 'University of Gondar ICT Center',
    location: 'Gondar, Ethiopia',
    period: 'Nov 2025 – Jan 2026',
    points: [
      'Supported the maintenance and troubleshooting of campus ICT systems and equipment.',
      'Helped resolve software and network-related issues to improve service continuity.',
      'Collaborated with staff to strengthen digital service delivery and user support.',
    ],
  },
];

export const education = {
  degree: 'B.Sc. Computer Science',
  institution: 'University of Gondar',
  period: 'Sep 2022 – Jun 2026',
  cgpa: '3.76',
  exitExam: '74',
  projectTitle: 'AI-Based Student Assistance Chatbot Mobile Application',
  projectDescription:
    'Developed an AI-powered student assistance chatbot mobile application for the University of Gondar to support academic guidance and student communication.',
};

export const skills = [
  {
    id: 1,
    name: 'Java',
    icon: FaJava,
    color: 'text-orange-500',
    description: 'OOP principles, algorithms, software architecture, and system design.',
    level: 'Advanced',
  },
  {
    id: 2,
    name: 'JavaScript',
    icon: FaJs,
    color: 'text-yellow-400',
    description: 'ES6+, async/await patterns, and DOM manipulation with modern workflows.',
    level: 'Advanced',
  },
  {
    id: 3,
    name: 'React',
    icon: FaReact,
    color: 'text-cyan-400',
    description: 'Component architecture, hooks, Redux, and single-page app development.',
    level: 'Advanced',
  },
  {
    id: 4,
    name: 'HTML & CSS',
    icon: FaHtml5,
    color: 'text-orange-500',
    description: 'Semantic markup, responsive layouts, Flexbox, Grid, and UI styling.',
    level: 'Advanced',
  },
  {
    id: 5,
    name: 'Python',
    icon: FaPython,
    color: 'text-blue-500',
    description: 'Scripting, data structures, OOP, and Django/FastAPI development.',
    level: 'Proficient',
  },
  {
    id: 6,
    name: 'MySQL',
    icon: SiMysql,
    color: 'text-sky-400',
    description: 'Schema design, CRUD operations, indexing, and complex queries.',
    level: 'Proficient',
  },
  {
    id: 7,
    name: 'Flutter',
    icon: SiFlutter,
    color: 'text-cyan-300',
    description: 'Cross-platform mobile UI development with state management and API integration.',
    level: 'Proficient',
  },
  {
    id: 8,
    name: 'Dart',
    icon: SiDart,
    color: 'text-blue-400',
    description: 'Strongly typed app logic, async programming, and clean UI patterns.',
    level: 'Proficient',
  },
  {
    id: 9,
    name: 'CSS',
    icon: FaCss3Alt,
    color: 'text-sky-500',
    description: 'Modern styling, responsive design, animation, and polished interfaces.',
    level: 'Advanced',
  },
  {
    id: 10,
    name: 'Databases',
    icon: FaDatabase,
    color: 'text-emerald-400',
    description: 'Data modeling, query optimization, and integrating persistent application data.',
    level: 'Proficient',
  },
];

export const certificates = [
  {
    id: 1,
    name: 'Introduction to Cyber Security',
    issuer: 'Cisco Networking Academy',
    file: publicAsset('cirtificate/Introduction_to_Cybersecurity_certificate_adanedessie18-gmail-com_9e79344f-b47b-465d-af96-6b1b5ae813fb.pdf'),
  },
  {
    id: 2,
    name: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    file: publicAsset('cirtificate/Networking_Basics_certificate_adanedessie18-gmail-com_479249cc-0939-4348-b27d-be7b7bc91094.pdf'),
  },
  {
    id: 3,
    name: 'AI Fundamentals',
    issuer: 'Udacity (Global Chapters – Ethiopia, Ethio Coders)',
    file: publicAsset('cirtificate/adane_udacity_5th_coder.pdf'),
  },
];

export const languagesAndHobbies = {
  languages: [
    { name: 'Amharic', level: 'Native' },
    { name: 'English', level: 'Fluent' },
  ],
  hobbies: [
    'Movies',
    'Volunteering / charity work',
    'Sports',
    'Reading scientific journals & books',
    'Visiting historical places',
  ],
};

export const contactItems = [
  { label: 'Email', value: 'adanedessie19@gmail.com', href: 'mailto:adanedessie19@gmail.com', icon: 'mail' },
  { label: 'Phone', value: '+251 929 572 528', href: 'tel:+251929572528', icon: 'phone' },
  { label: 'Location', value: 'Addis Ababa, Ethiopia', href: '#', icon: 'location' },
];

export const socialLinks = [
  { id: 1, name: 'GitHub', url: 'https://github.com/Adane-19', icon: FaGithub },
  { id: 2, name: 'LinkedIn', url: 'https://www.linkedin.com/in/adane-dessie-b22801372', icon: FaLinkedin },
];

export const profileImage = publicAsset('photo.jpg');

export const projects = [
  {
    id: 1,
    title: 'Student Chatbot App',
    description: 'AI-powered mobile chatbot for student guidance and academic support.',
    image: publicAsset('chatbot-app.svg'),
    techStack: ['Flutter', 'Dart', 'Firebase', 'AI'],
    githubUrl: 'https://github.com/Adane-19/Sacha--final-year',
    liveUrl: '#',
  },
  {
    id: 2,
    title: 'Church Management System',
    subtitle: 'Academic Project | Azeze Teklehaymanot & Gebriel Church',
    description:
      'Developed a web-based system to digitize and organize church records and administrative activities.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    techStack: ['React', 'Django', 'REST API'],
    githubUrl: 'https://github.com/Adane-19/Azezo-church-managment',
    liveUrl: '#',
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description: 'Personal portfolio showcasing projects, skills and contact information.',
    image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80',
    techStack: ['React', 'Tailwind', 'Vite'],
    githubUrl: 'https://github.com/Adane-19/Portfolio-website',
    liveUrl: '#',
  },
];
