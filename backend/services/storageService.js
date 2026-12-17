import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Booking } from '../models/Booking.js';
import { Inquiry } from '../models/Inquiry.js';
import { CareerOpening } from '../models/CareerOpening.js';
import { FacultyApplication } from '../models/FacultyApplication.js';
import { AdminCredential } from '../models/AdminCredential.js';
import { SiteMedia } from '../models/SiteMedia.js';
import { SiteStat } from '../models/SiteStat.js';
import { Board } from '../models/Board.js';
import { Country } from '../models/Country.js';
import { Faculty } from '../models/Faculty.js';
import { PricingConfig } from '../models/PricingConfig.js';
import { Leadership } from '../models/Leadership.js';
import { Testimonial } from '../models/Testimonial.js';
import { isDatabaseConnected } from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '..', 'data');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const CAREERS_FILE = path.join(DATA_DIR, 'careers.json');
const APPLICATIONS_FILE = path.join(DATA_DIR, 'applications.json');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');
const MEDIA_FILE = path.join(DATA_DIR, 'media.json');
const STATS_FILE = path.join(DATA_DIR, 'stats.json');
const BOARDS_FILE = path.join(DATA_DIR, 'boards.json');
const COUNTRIES_FILE = path.join(DATA_DIR, 'countries.json');
const FACULTY_FILE = path.join(DATA_DIR, 'faculty.json');
const PRICING_FILE = path.join(DATA_DIR, 'pricing.json');
const LEADERSHIP_FILE = path.join(DATA_DIR, 'leadership.json');
const TESTIMONIALS_FILE = path.join(DATA_DIR, 'testimonials.json');

export const DEFAULT_MEDIA_ITEMS = [
  {
    key: 'brand_logo',
    label: 'Website Brand Logo',
    section: 'General & Branding',
    description: 'Header logo, sticky navbar, footer, and admin management portal. Recommended: Transparent PNG (approx. 200x60px).',
    defaultUrl: '/assets/magpi-logo.png'
  },
  {
    key: 'home_hero',
    label: 'Home Page Hero Students Banner',
    section: 'Home Page',
    description: 'Main visual banner on the home page hero section. Recommended: High-res landscape image (approx. 1200x800px).',
    defaultUrl: '/assets/psittacus/hero-students.jpg'
  },
  {
    key: 'stats_student',
    label: 'Global Stats Student Avatar',
    section: 'Home Page',
    description: 'Student avatar displayed alongside global stats (98% Score Improvement). Recommended: Transparent PNG (approx. 400x500px).',
    defaultUrl: '/assets/psittacus/stats-student.png'
  },
  {
    key: 'cta_explore',
    label: 'Dual CTA: Explore Tuitions Card',
    section: 'Home Page',
    description: 'Illustration for "Experience the Magπ Advantage" 1-on-1 tutoring card.',
    defaultUrl: '/assets/psittacus/cta-explore.png'
  },
  {
    key: 'cta_enroll',
    label: 'Dual CTA: Enroll in Courses Card',
    section: 'Home Page',
    description: 'Illustration for "Expand Horizons with Skill-Based Learning" card.',
    defaultUrl: '/assets/psittacus/cta-enroll.png'
  },
  {
    key: 'course_academic',
    label: 'Course Banner: Academic Tutoring',
    section: 'Skill Courses',
    description: 'Banner for IGCSE, IB DP, AS/A-Level & SABIS board tutoring.',
    defaultUrl: '/assets/psittacus/course-academic.jpg'
  },
  {
    key: 'course_coding',
    label: 'Course Banner: Coding & Programming',
    section: 'Skill Courses',
    description: 'Banner for Python, Web Dev, Scratch, AI & Robotics classes.',
    defaultUrl: '/assets/psittacus/course-coding.jpg'
  },
  {
    key: 'course_communication',
    label: 'Course Banner: Communication Skills',
    section: 'Skill Courses',
    description: 'Banner for Public Speaking, Debating, and English Fluency.',
    defaultUrl: '/assets/psittacus/course-communication.jpg'
  },
  {
    key: 'course_languages',
    label: 'Course Banner: Global Languages',
    section: 'Skill Courses',
    description: 'Banner for French, Spanish, German & Mandarin courses.',
    defaultUrl: '/assets/psittacus/course-languages.jpg'
  },
  {
    key: 'course_reasoning',
    label: 'Course Banner: Reasoning & Aptitude',
    section: 'Skill Courses',
    description: 'Banner for Mental Math, Olympiads, and Critical Thinking.',
    defaultUrl: '/assets/psittacus/course-reasoning.jpg'
  }
];

export const DEFAULT_SITE_STATS = [
  {
    key: 'students',
    value: '12.5K+',
    label: 'Total Students',
    defaultValue: '12.5K+',
    defaultLabel: 'Total Students',
    description: 'Total students counter displayed on the homepage stats bar and About Us page.',
    order: 1
  },
  {
    key: 'teachers',
    value: '250+',
    label: 'Total Teachers',
    defaultValue: '250+',
    defaultLabel: 'Total Teachers',
    description: 'Total teachers/faculty counter displayed on the homepage stats bar.',
    order: 2
  },
  {
    key: 'courses',
    value: '50+',
    label: 'Total Courses',
    defaultValue: '50+',
    defaultLabel: 'Total Courses',
    description: 'Total courses/programs counter displayed on the homepage stats bar.',
    order: 3
  }
];

export const DEFAULT_BOARDS = [
  {
    name: 'IB',
    description: 'International Baccalaureate (PYP, MYP & DP)',
    order: 1,
    isActive: true
  },
  {
    name: 'IGCSE',
    description: 'Cambridge IGCSE & O-Level',
    order: 2,
    isActive: true
  },
  {
    name: 'SABIS',
    description: 'SABIS Educational System',
    order: 3,
    isActive: true
  },
  {
    name: 'A & AS Level',
    description: 'Cambridge & Edexcel AS / A-Level',
    order: 4,
    isActive: true
  }
];

export const DEFAULT_COUNTRIES = [
  { name: 'Australia', code: 'AU', flag: '/assets/psittacus/flag-australia.png', order: 1, isActive: true },
  { name: 'UAE', code: 'AE', flag: '/assets/psittacus/flag-uae.png', order: 2, isActive: true },
  { name: 'Canada', code: 'CA', flag: '/assets/psittacus/flag-canada.png', order: 3, isActive: true },
  { name: 'Singapore', code: 'SG', flag: '/assets/psittacus/flag-singapore.png', order: 4, isActive: true },
  { name: 'Kuwait', code: 'KW', flag: '/assets/psittacus/flag-kuwait.png', order: 5, isActive: true },
  { name: 'Netherlands', code: 'NL', flag: '/assets/psittacus/flag-netherlands.png', order: 6, isActive: true },
  { name: 'India', code: 'IN', flag: '/assets/psittacus/flag-india.png', order: 7, isActive: true },
  { name: 'USA', code: 'US', flag: '/assets/psittacus/flag-usa.png', order: 8, isActive: true },
  { name: 'United Kingdom', code: 'GB', flag: '/assets/psittacus/flag-uk.png', order: 9, isActive: true },
  { name: 'New Zealand', code: 'NZ', flag: '/assets/psittacus/flag-nz.png', order: 10, isActive: true },
  { name: 'Saudi Arabia', code: 'SA', flag: '/assets/psittacus/flag-saudi.png', order: 11, isActive: true },
  { name: 'South Africa', code: 'ZA', flag: '/assets/psittacus/flag-southafrica.png', order: 12, isActive: true }
];

export const DEFAULT_FACULTY = [
  {
    name: 'Dr. Jonathan Vance',
    category: 'stem',
    role: 'Cambridge IGCSE & A-Level Lead Examiner',
    degree: 'PhD in Applied Mathematics, Cambridge University',
    rating: 4.99,
    reviews: 148,
    hours: '1,850+ hrs',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    tags: ['Cambridge IGCSE', 'A-Level Math', 'Further Math', 'Physics'],
    reviewSnippet: 'Helped my daughter jump from a C to an A* in Cambridge IGCSE Extended Math in under 4 months.',
    parent: 'Mrs. Al-Mansoor (Dubai, UAE)',
    order: 1,
    isActive: true
  },
  {
    name: 'Elena Rostova',
    category: 'ib',
    role: 'Senior IB Diploma (DP) Examiner',
    degree: 'MSc Imperial College London • 45/45 IB Alum',
    rating: 4.98,
    reviews: 124,
    hours: '1,420+ hrs',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    tags: ['IB DP Physics HL/SL', 'IB Math AA', 'Internal Assessment (IA)'],
    reviewSnippet: 'Elena knows the IB mark scheme inside out. Her guidance on the Physics IA was worth gold.',
    parent: 'Marcus Thorne (Singapore)',
    order: 2,
    isActive: true
  },
  {
    name: 'Priya Sharma',
    category: 'coding',
    role: 'AI & Computational Thinking Lead',
    degree: 'BTech Computer Science • Stanford AI Fellow',
    rating: 4.97,
    reviews: 96,
    hours: '1,100+ hrs',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    tags: ['Python for Kids', 'AI & Machine Learning', 'USACO Coding'],
    reviewSnippet: 'My 12-year old went from Scratch to building a functional Python game with Priya. Exceptional mentor.',
    parent: 'Sarah J. (London, UK)',
    order: 3,
    isActive: true
  },
  {
    name: 'Marcus Chen',
    category: 'stem',
    role: 'AP Calculus & SAT Master Mentor',
    degree: 'BSc Princeton University • 800/800 SAT Math',
    rating: 4.98,
    reviews: 112,
    hours: '1,350+ hrs',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    tags: ['AP Calculus BC', 'SAT Math 800', 'College Algebra'],
    reviewSnippet: 'Scored a 5 on AP Calculus BC thanks to Marcus. He makes high-level calculus completely intuitive.',
    parent: 'David K. (San Jose, USA)',
    order: 4,
    isActive: true
  },
  {
    name: 'Madame Sophie Laurent',
    category: 'languages',
    role: 'Native DELF/DALF French Examiner',
    degree: 'Sorbonne Université, Paris • Native French & Spanish',
    rating: 4.99,
    reviews: 88,
    hours: '1,200+ hrs',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    tags: ['DELF / DALF A1-B2', 'IGCSE French', 'Conversational Spanish'],
    reviewSnippet: 'Sophie took away my fear of oral French exams. I received full marks on my IGCSE speaking test!',
    parent: 'Tara N. (Doha, Qatar)',
    order: 5,
    isActive: true
  },
  {
    name: 'Dr. Tariq Al-Sayed',
    category: 'ib',
    role: 'IB Chemistry & Biology Specialist',
    degree: 'MD & Postgrad Oxford University',
    rating: 4.98,
    reviews: 104,
    hours: '1,600+ hrs',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    tags: ['IB Chemistry HL', 'AP Biology', 'Medical School Prep'],
    reviewSnippet: 'Tariq bridges theoretical chemistry with clinical applications. Brilliant teacher.',
    parent: 'Kareem H. (Riyadh, KSA)',
    order: 6,
    isActive: true
  }
];

export const DEFAULT_LEADERSHIP = [
  {
    name: "Dr. Elena Vance",
    role: "Head of Sciences & IB DP Advisor",
    credentials: "Ph.D. Oxford, 14+ Years CAIE & IB Examiner",
    subjects: "Physics HL & Chemistry SL/HL",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    order: 1,
    isActive: true
  },
  {
    name: "Prof. Marcus Thorne",
    role: "Lead Faculty – Mathematics & AP Prep",
    credentials: "M.Sc. Imperial College London, 11+ Years",
    subjects: "Pure Math, AP Calculus BC & Math AA",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    order: 2,
    isActive: true
  },
  {
    name: "Dr. Sunita Rao",
    role: "Director of Pedagogy & Olympiad Aptitude",
    credentials: "M.Ed. Harvard GSE, IMO National Coach",
    subjects: "Olympiad Math, Vedic Computation & STEP",
    image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=600&q=80",
    order: 3,
    isActive: true
  },
  {
    name: "Liam Chen",
    role: "Head of Tech & Future Skills Lab",
    credentials: "B.S. CS UC Berkeley, Former Tech Lead",
    subjects: "Python, AI / Machine Learning & Web Dev",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    order: 4,
    isActive: true
  }
];

export const DEFAULT_PRICING_CONFIG = {
  key: 'default',
  currencySymbol: '$',
  curriculums: [
    { key: 'Cambridge IGCSE', name: 'Cambridge IGCSE / GCSE', tag: 'Grades 9-10', baseRate: 36 },
    { key: 'IB MYP / DP', name: 'IB Diploma (DP) & MYP', tag: 'Standard & Higher Level', baseRate: 46 },
    { key: 'AS & A-Levels', name: 'Cambridge & Edexcel A-Levels', tag: 'Grades 11-12', baseRate: 44 },
    { key: 'US Common Core / AP', name: 'US Curriculum & AP Prep', tag: 'College Board Aligned', baseRate: 42 },
    { key: 'STEAM & AI Coding', name: 'STEAM, Python & AI Labs', tag: 'Ages 8-18', baseRate: 38 },
    { key: 'Global Languages', name: 'French, Spanish & German', tag: 'DELF / DELE Prep', baseRate: 34 }
  ],
  tiers: [
    { key: 'mentor', name: 'Senior Mentor', multiplier: 1.0, desc: 'Accredited specialist with 3+ years proven student track record.' },
    { key: 'examiner', name: 'Master Examiner Tier', multiplier: 1.25, desc: 'Official Cambridge/IB Board examiner or Ivy/Oxbridge alumnus.' }
  ],
  commitments: [
    { hours: 2, label: '2 hrs / week', totalMonth: 8, discountPercent: 0, tag: 'Steady Pace', popular: false },
    { hours: 4, label: '4 hrs / week', totalMonth: 16, discountPercent: 10, tag: 'Most Popular', popular: true },
    { hours: 6, label: '6 hrs / week', totalMonth: 24, discountPercent: 18, tag: 'Exam Fast-Track', popular: false },
    { hours: 8, label: '8 hrs / week', totalMonth: 32, discountPercent: 22, tag: 'Comprehensive Double-Subject', popular: false }
  ]
};

export const DEFAULT_TESTIMONIALS = [
  {
    quote: "My child developed real, useful skills in a fun and interactive way. Always something new to learn here!",
    author: "Ayaz Ahmed Khan",
    role: "Parent of Ibrahim Khan",
    rating: 5,
    order: 1,
    isActive: true
  },
  {
    quote: "The structure helped my child think quickly and organize ideas clearly. The sessions built confidence under pressure.",
    author: "Nishat Anjum",
    role: "Parent of Sarah Javed",
    rating: 5,
    order: 2,
    isActive: true
  },
  {
    quote: "Thank you for creating such engaging learning opportunities! The sessions made complex topics easy and enjoyable to understand.",
    author: "Thomas",
    role: "Parent of Davian & Cristabel Thomas",
    rating: 5,
    order: 3,
    isActive: true
  }
];

const DEFAULT_CAREERS = [
  {
    title: "Cambridge IGCSE & A-Level Mathematics Faculty",
    type: "Part-time / Full-time Remote",
    location: "Global (Remote)",
    compensation: "$35 - $65 / hr",
    boards: "CAIE 0580/0607, Edexcel 4MA1, Pure Math P1-P3, Mechanics",
    requirements: "Minimum 4+ years verified IGCSE/A-Level teaching experience. Examiner experience preferred.",
    isActive: true,
    order: 1
  },
  {
    title: "IB Diploma Physics & Chemistry Specialist (HL)",
    type: "Remote Flexible",
    location: "Global (Remote)",
    compensation: "$40 - $70 / hr",
    boards: "IB DP Physics HL & Chemistry HL, IA Mentorship",
    requirements: "Demonstrated track record of guiding students to 6/7 in IB DP. In-depth familiarity with Internal Assessment rubrics.",
    isActive: true,
    order: 2
  },
  {
    title: "Python, AI & Robotics Mentor for Kids",
    type: "Remote Flexible",
    location: "Global (Remote)",
    compensation: "$30 - $55 / hr",
    boards: "Scratch, Python, Pygame, Web Dev, OpenCV",
    requirements: "Passionate CS graduate or developer with exceptional communication skills and enthusiasm for mentoring kids aged 8-16.",
    isActive: true,
    order: 3
  },
  {
    title: "Native French / Spanish Language Educator",
    type: "Remote Flexible",
    location: "Global (Remote)",
    compensation: "$30 - $50 / hr",
    boards: "CEFR A1-B2, DELF Prim/Junior, DELE, IB French/Spanish B",
    requirements: "Native fluency in French or Spanish. Prior experience preparing students for official CEFR or board language exams.",
    isActive: true,
    order: 4
  },
  {
    title: "Public Speaking, MUN & Debate Coach",
    type: "Remote Flexible",
    location: "Global (Remote)",
    compensation: "$35 - $60 / hr",
    boards: "WSDC Parliamentary Debate, Harvard MUN, Oratory",
    requirements: "Former university competitive debater or MUN Best Delegate winner with coaching credentials for youth.",
    isActive: true,
    order: 5
  }
];

// Ensure local fallback directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const readLocal = (file) => {
  try {
    if (!fs.existsSync(file)) return [];
    return JSON.parse(fs.readFileSync(file, 'utf8') || '[]');
  } catch (err) {
    console.error(`Error reading ${file}:`, err.message);
    return [];
  }
};

const writeLocal = (file, data) => {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error(`Error writing ${file}:`, err.message);
  }
};

export const storageService = {
  // --- Bookings ---
  async createBooking(payload) {
    if (isDatabaseConnected()) {
      const doc = new Booking(payload);
      return await doc.save();
    } else {
      const list = readLocal(BOOKINGS_FILE);
      const newEntry = {
        _id: 'local_' + Date.now(),
        ...payload,
        createdAt: new Date().toISOString()
      };
      list.unshift(newEntry);
      writeLocal(BOOKINGS_FILE, list);
      return newEntry;
    }
  },

  async getBookings() {
    if (isDatabaseConnected()) {
      return await Booking.find().sort({ createdAt: -1 }).lean();
    } else {
      return readLocal(BOOKINGS_FILE);
    }
  },

  async updateBooking(id, updateData) {
    if (isDatabaseConnected() && !id.startsWith('local_')) {
      return await Booking.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true }
      ).lean();
    } else {
      const list = readLocal(BOOKINGS_FILE);
      const idx = list.findIndex(b => b._id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...updateData };
        writeLocal(BOOKINGS_FILE, list);
        return list[idx];
      }
      return null;
    }
  },

  // --- Inquiries ---
  async createInquiry(payload) {
    if (isDatabaseConnected()) {
      const doc = new Inquiry(payload);
      return await doc.save();
    } else {
      const list = readLocal(INQUIRIES_FILE);
      const newEntry = {
        _id: 'inq_' + Date.now(),
        ...payload,
        createdAt: new Date().toISOString()
      };
      list.unshift(newEntry);
      writeLocal(INQUIRIES_FILE, list);
      return newEntry;
    }
  },

  async getInquiries() {
    if (isDatabaseConnected()) {
      return await Inquiry.find().sort({ createdAt: -1 }).lean();
    } else {
      return readLocal(INQUIRIES_FILE);
    }
  },

  // --- Career Openings ---
  async getCareerOpenings({ activeOnly = false } = {}) {
    if (isDatabaseConnected()) {
      const count = await CareerOpening.countDocuments();
      if (count === 0) {
        // Auto-seed default careers
        await CareerOpening.insertMany(DEFAULT_CAREERS);
      }
      const query = activeOnly ? { isActive: true } : {};
      return await CareerOpening.find(query).sort({ order: 1, createdAt: -1 }).lean();
    } else {
      let list = readLocal(CAREERS_FILE);
      if (!list || list.length === 0) {
        list = DEFAULT_CAREERS.map((c, i) => ({
          _id: 'job_' + (Date.now() + i),
          ...c,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }));
        writeLocal(CAREERS_FILE, list);
      }
      if (activeOnly) {
        return list.filter(item => item.isActive !== false);
      }
      return list;
    }
  },

  async createCareerOpening(payload) {
    if (isDatabaseConnected()) {
      const doc = new CareerOpening({
        ...payload,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      return await doc.save();
    } else {
      const list = readLocal(CAREERS_FILE);
      const newEntry = {
        _id: 'job_' + Date.now(),
        ...payload,
        isActive: payload.isActive !== undefined ? payload.isActive : true,
        order: payload.order !== undefined ? payload.order : list.length + 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      list.unshift(newEntry);
      writeLocal(CAREERS_FILE, list);
      return newEntry;
    }
  },

  async updateCareerOpening(id, updateData) {
    if (isDatabaseConnected() && !id.startsWith('job_')) {
      return await CareerOpening.findByIdAndUpdate(
        id,
        { $set: { ...updateData, updatedAt: new Date() } },
        { new: true }
      ).lean();
    } else {
      const list = readLocal(CAREERS_FILE);
      const idx = list.findIndex(c => c._id === id);
      if (idx !== -1) {
        list[idx] = { 
          ...list[idx], 
          ...updateData,
          updatedAt: new Date().toISOString() 
        };
        writeLocal(CAREERS_FILE, list);
        return list[idx];
      }
      return null;
    }
  },

  async deleteCareerOpening(id) {
    if (isDatabaseConnected() && !id.startsWith('job_')) {
      const result = await CareerOpening.findByIdAndDelete(id);
      return Boolean(result);
    } else {
      let list = readLocal(CAREERS_FILE);
      const prevLen = list.length;
      list = list.filter(c => c._id !== id);
      writeLocal(CAREERS_FILE, list);
      return list.length < prevLen;
    }
  },

  // --- Faculty Applications ---
  async createFacultyApplication(payload) {
    if (isDatabaseConnected()) {
      const doc = new FacultyApplication(payload);
      return await doc.save();
    } else {
      const list = readLocal(APPLICATIONS_FILE);
      const newEntry = {
        _id: 'app_' + Date.now(),
        ...payload,
        status: payload.status || 'New',
        createdAt: new Date().toISOString()
      };
      list.unshift(newEntry);
      writeLocal(APPLICATIONS_FILE, list);
      return newEntry;
    }
  },

  async getFacultyApplications() {
    if (isDatabaseConnected()) {
      return await FacultyApplication.find().sort({ createdAt: -1 }).lean();
    } else {
      return readLocal(APPLICATIONS_FILE);
    }
  },

  async updateFacultyApplicationStatus(id, status) {
    if (isDatabaseConnected() && !id.startsWith('app_')) {
      return await FacultyApplication.findByIdAndUpdate(
        id,
        { $set: { status } },
        { new: true }
      ).lean();
    } else {
      const list = readLocal(APPLICATIONS_FILE);
      const idx = list.findIndex(a => a._id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], status };
        writeLocal(APPLICATIONS_FILE, list);
        return list[idx];
      }
      return null;
    }
  },

  async getAdminCredentials() {
    const fallbackPassword = process.env.ADMIN_PASSWORD || 'magpi2026';
    const defaultUser = (process.env.ADMIN_USERNAME || 'admin').trim().toLowerCase();

    // 1. Check MongoDB Atlas
    if (isDatabaseConnected()) {
      try {
        const doc = await AdminCredential.findOne({ username: 'admin' }).lean();
        if (doc && doc.password) {
          return { username: doc.username, password: doc.password };
        }
      } catch (err) {
        console.warn('[Storage] Could not fetch admin credentials from MongoDB:', err.message);
      }
    }

    // 2. Check local JSON fallback
    try {
      if (fs.existsSync(ADMIN_FILE)) {
        const data = JSON.parse(fs.readFileSync(ADMIN_FILE, 'utf-8'));
        if (data && data.password) {
          return { username: data.username || defaultUser, password: data.password };
        }
      }
    } catch (err) {
      console.warn('[Storage] Could not read admin.json:', err.message);
    }

    // 3. Fallback to environment variables
    return { username: defaultUser, password: fallbackPassword };
  },

  async updateAdminPassword(newPassword) {
    const defaultUser = 'admin';

    // 1. Save to MongoDB Atlas if connected
    if (isDatabaseConnected()) {
      try {
        await AdminCredential.findOneAndUpdate(
          { username: defaultUser },
          { password: newPassword, updatedAt: new Date() },
          { upsert: true, new: true }
        );
      } catch (err) {
        console.warn('[Storage] Failed to update admin in MongoDB:', err.message);
      }
    }

    // 2. Save to local fallback JSON
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(
        ADMIN_FILE,
        JSON.stringify({ username: defaultUser, password: newPassword, updatedAt: new Date().toISOString() }, null, 2),
        'utf-8'
      );
    } catch (err) {
      console.warn('[Storage] Failed to write admin.json:', err.message);
    }

    return true;
  },

  /**
   * Retrieve all website media slots merged with active database / JSON customizations
   */
  async getSiteMedia() {
    let savedMediaMap = {};

    // 1. Try fetching from MongoDB Atlas
    if (isDatabaseConnected()) {
      try {
        const docs = await SiteMedia.find().lean();
        docs.forEach(doc => {
          if (doc.key) {
            savedMediaMap[doc.key] = doc;
          }
        });
      } catch (err) {
        console.warn('[Storage] Could not fetch site media from MongoDB:', err.message);
      }
    }

    // 2. Try merging from local JSON fallback if MongoDB not connected or empty
    if (Object.keys(savedMediaMap).length === 0) {
      try {
        if (fs.existsSync(MEDIA_FILE)) {
          const fileData = JSON.parse(fs.readFileSync(MEDIA_FILE, 'utf-8'));
          if (Array.isArray(fileData)) {
            fileData.forEach(item => {
              if (item.key) savedMediaMap[item.key] = item;
            });
          } else if (typeof fileData === 'object' && fileData !== null) {
            savedMediaMap = fileData;
          }
        }
      } catch (err) {
        console.warn('[Storage] Could not read media.json:', err.message);
      }
    }

    // 3. Merge with DEFAULT_MEDIA_ITEMS so all slots are guaranteed to exist
    const items = DEFAULT_MEDIA_ITEMS.map(def => {
      const saved = savedMediaMap[def.key] || {};
      const customUrl = (saved.imageUrl && saved.imageUrl.trim()) ? saved.imageUrl.trim() : '';
      return {
        key: def.key,
        label: saved.label || def.label,
        section: saved.section || def.section,
        description: saved.description || def.description,
        defaultUrl: def.defaultUrl,
        imageUrl: customUrl,
        activeUrl: customUrl || def.defaultUrl,
        isCustom: Boolean(customUrl),
        updatedAt: saved.updatedAt || null,
        updatedBy: saved.updatedBy || 'admin'
      };
    });

    const map = {};
    items.forEach(item => {
      map[item.key] = item.activeUrl;
    });

    return { items, map };
  },

  /**
   * Update or upload custom image for a media slot
   */
  async updateSiteMediaItem(key, imageUrl, updatedBy = 'admin') {
    const cleanKey = String(key).trim().toLowerCase();
    const cleanUrl = String(imageUrl || '').trim();

    const def = DEFAULT_MEDIA_ITEMS.find(d => d.key === cleanKey) || {
      key: cleanKey,
      label: cleanKey.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      section: 'Custom',
      description: '',
      defaultUrl: cleanUrl
    };

    const updatePayload = {
      key: cleanKey,
      label: def.label,
      section: def.section,
      description: def.description,
      defaultUrl: def.defaultUrl,
      imageUrl: cleanUrl,
      updatedAt: new Date(),
      updatedBy: updatedBy || 'admin'
    };

    // 1. Update in MongoDB Atlas
    if (isDatabaseConnected()) {
      try {
        await SiteMedia.findOneAndUpdate(
          { key: cleanKey },
          updatePayload,
          { upsert: true, new: true }
        );
      } catch (err) {
        console.warn('[Storage] Failed to update media in MongoDB:', err.message);
      }
    }

    // 2. Update in local media.json fallback
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      let existing = {};
      if (fs.existsSync(MEDIA_FILE)) {
        try {
          existing = JSON.parse(fs.readFileSync(MEDIA_FILE, 'utf-8'));
          if (Array.isArray(existing)) {
            const temp = {};
            existing.forEach(i => { if (i.key) temp[i.key] = i; });
            existing = temp;
          }
        } catch (_) {
          existing = {};
        }
      }
      existing[cleanKey] = updatePayload;
      fs.writeFileSync(MEDIA_FILE, JSON.stringify(existing, null, 2), 'utf-8');
    } catch (err) {
      console.warn('[Storage] Failed to write media.json:', err.message);
    }

    return {
      ...updatePayload,
      activeUrl: cleanUrl || def.defaultUrl,
      isCustom: Boolean(cleanUrl)
    };
  },

  /**
   * Reset a media slot back to its default asset
   */
  async resetSiteMediaItem(key, updatedBy = 'admin') {
    return this.updateSiteMediaItem(key, '', updatedBy);
  },

  // --- Global Site Statistics ---
  async getSiteStats() {
    let savedStatsMap = {};

    if (isDatabaseConnected()) {
      try {
        const docs = await SiteStat.find().lean();
        docs.forEach(doc => {
          if (doc.key) {
            savedStatsMap[doc.key] = doc;
          }
        });
      } catch (err) {
        console.warn('[Storage] Could not fetch site stats from MongoDB:', err.message);
      }
    }

    if (Object.keys(savedStatsMap).length === 0) {
      try {
        if (fs.existsSync(STATS_FILE)) {
          const fileData = JSON.parse(fs.readFileSync(STATS_FILE, 'utf-8'));
          if (Array.isArray(fileData)) {
            fileData.forEach(item => {
              if (item.key) savedStatsMap[item.key] = item;
            });
          } else if (typeof fileData === 'object' && fileData !== null) {
            savedStatsMap = fileData;
          }
        }
      } catch (err) {
        console.warn('[Storage] Could not read stats.json:', err.message);
      }
    }

    const items = DEFAULT_SITE_STATS.map(def => {
      const saved = savedStatsMap[def.key] || {};
      const activeValue = (saved.value && String(saved.value).trim()) ? String(saved.value).trim() : def.defaultValue;
      const activeLabel = (saved.label && String(saved.label).trim()) ? String(saved.label).trim() : def.defaultLabel;
      const isCustom = activeValue !== def.defaultValue || activeLabel !== def.defaultLabel;

      return {
        key: def.key,
        value: activeValue,
        label: activeLabel,
        defaultValue: def.defaultValue,
        defaultLabel: def.defaultLabel,
        description: def.description,
        order: def.order,
        isCustom,
        updatedAt: saved.updatedAt || null,
        updatedBy: saved.updatedBy || 'admin'
      };
    });

    const map = {};
    items.forEach(item => {
      map[item.key] = {
        value: item.value,
        label: item.label
      };
    });

    return { items, map };
  },

  async updateSiteStats(updates, updatedBy = 'admin') {
    const allowedKeys = new Set(DEFAULT_SITE_STATS.map(s => s.key));
    const current = await this.getSiteStats();
    const currentByKey = Object.fromEntries(current.items.map(item => [item.key, item]));

    let localExisting = {};
    try {
      if (fs.existsSync(STATS_FILE)) {
        const parsed = JSON.parse(fs.readFileSync(STATS_FILE, 'utf-8'));
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          localExisting = parsed;
        }
      }
    } catch (_) {
      localExisting = {};
    }

    for (const entry of updates) {
      const cleanKey = String(entry.key || '').trim().toLowerCase();
      if (!allowedKeys.has(cleanKey)) continue;

      const base = currentByKey[cleanKey] || DEFAULT_SITE_STATS.find(s => s.key === cleanKey);
      const nextValue = entry.value !== undefined ? String(entry.value).trim() : base.value;
      const nextLabel = entry.label !== undefined ? String(entry.label).trim() : base.label;

      const payload = {
        key: cleanKey,
        value: nextValue || base.defaultValue,
        label: nextLabel || base.defaultLabel,
        order: base.order,
        updatedAt: new Date(),
        updatedBy: updatedBy || 'admin'
      };

      if (isDatabaseConnected()) {
        try {
          await SiteStat.findOneAndUpdate(
            { key: cleanKey },
            payload,
            { upsert: true, new: true }
          );
        } catch (err) {
          console.warn('[Storage] Failed to update site stat in MongoDB:', err.message);
        }
      }

      localExisting[cleanKey] = payload;
    }

    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(STATS_FILE, JSON.stringify(localExisting, null, 2), 'utf-8');
    } catch (err) {
      console.warn('[Storage] Failed to write stats.json:', err.message);
    }

    return this.getSiteStats();
  },

  async resetSiteStats(key = null, updatedBy = 'admin') {
    const targets = key
      ? DEFAULT_SITE_STATS.filter(s => s.key === String(key).trim().toLowerCase())
      : DEFAULT_SITE_STATS;

    if (targets.length === 0) {
      return this.getSiteStats();
    }

    const resetPayloads = targets.map(def => ({
      key: def.key,
      value: def.defaultValue,
      label: def.defaultLabel
    }));

    return this.updateSiteStats(resetPayloads, updatedBy);
  },

  // --- Academic Leadership ---
  async getLeadership({ activeOnly = false } = {}) {
    if (isDatabaseConnected()) {
      const count = await Leadership.countDocuments();
      if (count === 0) {
        // Auto-seed default leadership
        await Leadership.insertMany(DEFAULT_LEADERSHIP);
      }
      const query = activeOnly ? { isActive: true } : {};
      return await Leadership.find(query).sort({ order: 1, createdAt: 1 }).lean();
    } else {
      let list = readLocal(LEADERSHIP_FILE);
      if (!list || list.length === 0) {
        list = DEFAULT_LEADERSHIP.map((m, i) => ({
          _id: 'ldr_' + (Date.now() + i),
          ...m,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }));
        writeLocal(LEADERSHIP_FILE, list);
      }
      if (activeOnly) {
        return list.filter(item => item.isActive !== false);
      }
      return list.sort((a, b) => (a.order || 0) - (b.order || 0));
    }
  },

  async createLeadership(payload) {
    if (isDatabaseConnected()) {
      const doc = new Leadership({
        ...payload,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      return await doc.save();
    } else {
      const list = readLocal(LEADERSHIP_FILE);
      const newEntry = {
        _id: 'ldr_' + Date.now(),
        ...payload,
        isActive: payload.isActive !== undefined ? Boolean(payload.isActive) : true,
        order: payload.order !== undefined ? Number(payload.order) : list.length + 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      list.push(newEntry);
      writeLocal(LEADERSHIP_FILE, list);
      return newEntry;
    }
  },

  async updateLeadership(id, updateData) {
    if (isDatabaseConnected() && !id.startsWith('ldr_')) {
      return await Leadership.findByIdAndUpdate(
        id,
        { $set: { ...updateData, updatedAt: new Date() } },
        { new: true }
      ).lean();
    } else {
      const list = readLocal(LEADERSHIP_FILE);
      const idx = list.findIndex(m => m._id === id);
      if (idx !== -1) {
        list[idx] = {
          ...list[idx],
          ...updateData,
          updatedAt: new Date().toISOString()
        };
        writeLocal(LEADERSHIP_FILE, list);
        return list[idx];
      }
      return null;
    }
  },

  async deleteLeadership(id) {
    if (isDatabaseConnected() && !id.startsWith('ldr_')) {
      return await Leadership.findByIdAndDelete(id).lean();
    } else {
      let list = readLocal(LEADERSHIP_FILE);
      const exists = list.some(m => m._id === id);
      if (exists) {
        list = list.filter(m => m._id !== id);
        writeLocal(LEADERSHIP_FILE, list);
        return { _id: id };
      }
      return null;
    }
  },

  // --- Testimonials / Reviews ---
  async getTestimonials({ activeOnly = false } = {}) {
    if (isDatabaseConnected()) {
      const count = await Testimonial.countDocuments();
      if (count === 0) {
        // Auto-seed default testimonials
        await Testimonial.insertMany(DEFAULT_TESTIMONIALS);
      }
      const query = activeOnly ? { isActive: true } : {};
      return await Testimonial.find(query).sort({ order: 1, createdAt: 1 }).lean();
    } else {
      let list = readLocal(TESTIMONIALS_FILE);
      if (!list || list.length === 0) {
        list = DEFAULT_TESTIMONIALS.map((t, i) => ({
          _id: 'rev_' + (Date.now() + i),
          ...t,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }));
        writeLocal(TESTIMONIALS_FILE, list);
      }
      if (activeOnly) {
        return list.filter(item => item.isActive !== false);
      }
      return list.sort((a, b) => (a.order || 0) - (b.order || 0));
    }
  },

  async createTestimonial(payload) {
    if (isDatabaseConnected()) {
      const doc = new Testimonial({
        ...payload,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      return await doc.save();
    } else {
      const list = readLocal(TESTIMONIALS_FILE);
      const newEntry = {
        _id: 'rev_' + Date.now(),
        ...payload,
        rating: payload.rating !== undefined ? Number(payload.rating) : 5,
        isActive: payload.isActive !== undefined ? Boolean(payload.isActive) : true,
        order: payload.order !== undefined ? Number(payload.order) : list.length + 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      list.push(newEntry);
      writeLocal(TESTIMONIALS_FILE, list);
      return newEntry;
    }
  },

  async updateTestimonial(id, updateData) {
    if (isDatabaseConnected() && !id.startsWith('rev_')) {
      return await Testimonial.findByIdAndUpdate(
        id,
        { $set: { ...updateData, updatedAt: new Date() } },
        { new: true }
      ).lean();
    } else {
      const list = readLocal(TESTIMONIALS_FILE);
      const idx = list.findIndex(t => t._id === id);
      if (idx !== -1) {
        list[idx] = {
          ...list[idx],
          ...updateData,
          updatedAt: new Date().toISOString()
        };
        writeLocal(TESTIMONIALS_FILE, list);
        return list[idx];
      }
      return null;
    }
  },

  async deleteTestimonial(id) {
    if (isDatabaseConnected() && !id.startsWith('rev_')) {
      return await Testimonial.findByIdAndDelete(id).lean();
    } else {
      let list = readLocal(TESTIMONIALS_FILE);
      const exists = list.some(t => t._id === id);
      if (exists) {
        list = list.filter(t => t._id !== id);
        writeLocal(TESTIMONIALS_FILE, list);
        return { _id: id };
      }
      return null;
    }
  },

  // --- Global Academic Boards ---
  async getBoards({ activeOnly = false } = {}) {
    if (isDatabaseConnected()) {
      const count = await Board.countDocuments();
      if (count === 0) {
        await Board.insertMany(DEFAULT_BOARDS);
      }
      const query = activeOnly ? { isActive: true } : {};
      return await Board.find(query).sort({ order: 1, createdAt: 1 }).lean();
    } else {
      let list = readLocal(BOARDS_FILE);
      if (!list || list.length === 0) {
        list = DEFAULT_BOARDS.map((b, i) => ({
          _id: 'brd_' + (Date.now() + i),
          ...b,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }));
        writeLocal(BOARDS_FILE, list);
      }
      const filtered = activeOnly ? list.filter(item => item.isActive !== false) : list;
      return filtered.sort((a, b) => (a.order || 0) - (b.order || 0));
    }
  },

  async createBoard(payload) {
    if (isDatabaseConnected()) {
      const doc = new Board({
        ...payload,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      return await doc.save();
    } else {
      const list = readLocal(BOARDS_FILE);
      const newEntry = {
        _id: 'brd_' + Date.now(),
        ...payload,
        isActive: payload.isActive !== undefined ? Boolean(payload.isActive) : true,
        order: payload.order !== undefined ? Number(payload.order) : list.length + 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      list.push(newEntry);
      writeLocal(BOARDS_FILE, list);
      return newEntry;
    }
  },

  async updateBoard(id, updateData) {
    if (isDatabaseConnected() && !id.startsWith('brd_')) {
      return await Board.findByIdAndUpdate(
        id,
        { $set: { ...updateData, updatedAt: new Date() } },
        { new: true }
      ).lean();
    } else {
      const list = readLocal(BOARDS_FILE);
      const idx = list.findIndex(b => b._id === id);
      if (idx !== -1) {
        list[idx] = {
          ...list[idx],
          ...updateData,
          updatedAt: new Date().toISOString()
        };
        writeLocal(BOARDS_FILE, list);
        return list[idx];
      }
      return null;
    }
  },

  async deleteBoard(id) {
    if (isDatabaseConnected() && !id.startsWith('brd_')) {
      return await Board.findByIdAndDelete(id).lean();
    } else {
      let list = readLocal(BOARDS_FILE);
      const exists = list.some(b => b._id === id);
      if (exists) {
        list = list.filter(b => b._id !== id);
        writeLocal(BOARDS_FILE, list);
        return { _id: id };
      }
      return null;
    }
  },

  async resetBoards() {
    if (isDatabaseConnected()) {
      await Board.deleteMany({});
      return await Board.insertMany(DEFAULT_BOARDS);
    } else {
      const list = DEFAULT_BOARDS.map((b, i) => ({
        _id: 'brd_' + (Date.now() + i),
        ...b,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }));
      writeLocal(BOARDS_FILE, list);
      return list;
    }
  },

  // --- Global Reach Countries ---
  async getCountries({ activeOnly = false } = {}) {
    if (isDatabaseConnected()) {
      const count = await Country.countDocuments();
      if (count === 0) {
        await Country.insertMany(DEFAULT_COUNTRIES);
      }
      const query = activeOnly ? { isActive: true } : {};
      return await Country.find(query).sort({ order: 1, createdAt: 1 }).lean();
    } else {
      let list = readLocal(COUNTRIES_FILE);
      if (!list || list.length === 0) {
        list = DEFAULT_COUNTRIES.map((c, i) => ({
          _id: 'cnt_' + (Date.now() + i),
          ...c,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }));
        writeLocal(COUNTRIES_FILE, list);
      }
      const filtered = activeOnly ? list.filter(item => item.isActive !== false) : list;
      return filtered.sort((a, b) => (a.order || 0) - (b.order || 0));
    }
  },

  async createCountry(payload) {
    if (isDatabaseConnected()) {
      const doc = new Country({
        ...payload,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      return await doc.save();
    } else {
      const list = readLocal(COUNTRIES_FILE);
      const newEntry = {
        _id: 'cnt_' + Date.now(),
        ...payload,
        isActive: payload.isActive !== undefined ? Boolean(payload.isActive) : true,
        order: payload.order !== undefined ? Number(payload.order) : list.length + 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      list.push(newEntry);
      writeLocal(COUNTRIES_FILE, list);
      return newEntry;
    }
  },

  async updateCountry(id, updateData) {
    if (isDatabaseConnected() && !id.startsWith('cnt_')) {
      return await Country.findByIdAndUpdate(
        id,
        { $set: { ...updateData, updatedAt: new Date() } },
        { new: true }
      ).lean();
    } else {
      const list = readLocal(COUNTRIES_FILE);
      const idx = list.findIndex(c => c._id === id);
      if (idx !== -1) {
        list[idx] = {
          ...list[idx],
          ...updateData,
          updatedAt: new Date().toISOString()
        };
        writeLocal(COUNTRIES_FILE, list);
        return list[idx];
      }
      return null;
    }
  },

  async deleteCountry(id) {
    if (isDatabaseConnected() && !id.startsWith('cnt_')) {
      return await Country.findByIdAndDelete(id).lean();
    } else {
      let list = readLocal(COUNTRIES_FILE);
      const exists = list.some(c => c._id === id);
      if (exists) {
        list = list.filter(c => c._id !== id);
        writeLocal(COUNTRIES_FILE, list);
        return { _id: id };
      }
      return null;
    }
  },

  async resetCountries() {
    if (isDatabaseConnected()) {
      await Country.deleteMany({});
      return await Country.insertMany(DEFAULT_COUNTRIES);
    } else {
      const list = DEFAULT_COUNTRIES.map((c, i) => ({
        _id: 'cnt_' + (Date.now() + i),
        ...c,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }));
      writeLocal(COUNTRIES_FILE, list);
      return list;
    }
  },

  // --- Faculty Showcase (Board Examiners & Masters) ---
  async getFaculty({ activeOnly = false } = {}) {
    if (isDatabaseConnected()) {
      const count = await Faculty.countDocuments();
      if (count === 0) {
        await Faculty.insertMany(DEFAULT_FACULTY);
      }
      const query = activeOnly ? { isActive: true } : {};
      return await Faculty.find(query).sort({ order: 1, createdAt: 1 }).lean();
    } else {
      let list = readLocal(FACULTY_FILE);
      if (!list || list.length === 0) {
        list = DEFAULT_FACULTY.map((f, i) => ({
          _id: 'fac_' + (Date.now() + i),
          ...f,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }));
        writeLocal(FACULTY_FILE, list);
      }
      const filtered = activeOnly ? list.filter(item => item.isActive !== false) : list;
      return filtered.sort((a, b) => (a.order || 0) - (b.order || 0));
    }
  },

  async createFaculty(payload) {
    if (isDatabaseConnected()) {
      const doc = new Faculty({
        ...payload,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      return await doc.save();
    } else {
      const list = readLocal(FACULTY_FILE);
      const newEntry = {
        _id: 'fac_' + Date.now(),
        ...payload,
        isActive: payload.isActive !== undefined ? Boolean(payload.isActive) : true,
        order: payload.order !== undefined ? Number(payload.order) : list.length + 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      list.push(newEntry);
      writeLocal(FACULTY_FILE, list);
      return newEntry;
    }
  },

  async updateFaculty(id, updateData) {
    if (isDatabaseConnected() && !id.startsWith('fac_')) {
      return await Faculty.findByIdAndUpdate(
        id,
        { $set: { ...updateData, updatedAt: new Date() } },
        { new: true }
      ).lean();
    } else {
      const list = readLocal(FACULTY_FILE);
      const idx = list.findIndex(f => f._id === id);
      if (idx !== -1) {
        list[idx] = {
          ...list[idx],
          ...updateData,
          updatedAt: new Date().toISOString()
        };
        writeLocal(FACULTY_FILE, list);
        return list[idx];
      }
      return null;
    }
  },

  async deleteFaculty(id) {
    if (isDatabaseConnected() && !id.startsWith('fac_')) {
      return await Faculty.findByIdAndDelete(id).lean();
    } else {
      let list = readLocal(FACULTY_FILE);
      const exists = list.some(f => f._id === id);
      if (exists) {
        list = list.filter(f => f._id !== id);
        writeLocal(FACULTY_FILE, list);
        return { _id: id };
      }
      return null;
    }
  },

  async resetFaculty() {
    if (isDatabaseConnected()) {
      await Faculty.deleteMany({});
      return await Faculty.insertMany(DEFAULT_FACULTY);
    } else {
      const list = DEFAULT_FACULTY.map((f, i) => ({
        _id: 'fac_' + (Date.now() + i),
        ...f,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }));
      writeLocal(FACULTY_FILE, list);
      return list;
    }
  },

  // --- Tuition Calculator Pricing Config ---
  async getPricingConfig() {
    let saved = null;

    if (isDatabaseConnected()) {
      try {
        saved = await PricingConfig.findOne({ key: 'default' }).lean();
      } catch (err) {
        console.warn('[Storage] Could not fetch pricing config from MongoDB:', err.message);
      }
    }

    if (!saved) {
      try {
        if (fs.existsSync(PRICING_FILE)) {
          const parsed = JSON.parse(fs.readFileSync(PRICING_FILE, 'utf-8'));
          if (parsed && typeof parsed === 'object') {
            saved = parsed;
          }
        }
      } catch (err) {
        console.warn('[Storage] Could not read pricing.json:', err.message);
      }
    }

    const curriculums = Array.isArray(saved?.curriculums) && saved.curriculums.length > 0
      ? saved.curriculums
      : DEFAULT_PRICING_CONFIG.curriculums;
    const tiers = Array.isArray(saved?.tiers) && saved.tiers.length > 0
      ? saved.tiers
      : DEFAULT_PRICING_CONFIG.tiers;
    const commitments = Array.isArray(saved?.commitments) && saved.commitments.length > 0
      ? saved.commitments
      : DEFAULT_PRICING_CONFIG.commitments;

    return {
      key: 'default',
      currencySymbol: saved?.currencySymbol || DEFAULT_PRICING_CONFIG.currencySymbol,
      curriculums,
      tiers,
      commitments,
      updatedAt: saved?.updatedAt || null,
      updatedBy: saved?.updatedBy || 'admin'
    };
  },

  async updatePricingConfig(payload, updatedBy = 'admin') {
    const nextConfig = {
      key: 'default',
      currencySymbol: payload.currencySymbol || '$',
      curriculums: payload.curriculums,
      tiers: payload.tiers,
      commitments: payload.commitments,
      updatedAt: new Date(),
      updatedBy: updatedBy || 'admin'
    };

    if (isDatabaseConnected()) {
      try {
        await PricingConfig.findOneAndUpdate(
          { key: 'default' },
          nextConfig,
          { upsert: true, new: true }
        );
      } catch (err) {
        console.warn('[Storage] Failed to update pricing config in MongoDB:', err.message);
      }
    }

    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(PRICING_FILE, JSON.stringify(nextConfig, null, 2), 'utf-8');
    } catch (err) {
      console.warn('[Storage] Failed to write pricing.json:', err.message);
    }

    return this.getPricingConfig();
  },

  async resetPricingConfig(updatedBy = 'admin') {
    return this.updatePricingConfig(DEFAULT_PRICING_CONFIG, updatedBy);
  }
};


