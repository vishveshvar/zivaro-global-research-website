import React, { useState, useEffect, useRef } from 'react';
import {
  CheckCircle2,
  Stethoscope,
  Building2,
  HeartPulse,
  Phone,
  Mail,
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  AlertCircle,
  Send,
  UserPlus,
  Search,
  MapPin,
  Globe,
  Check,
  X,
} from 'lucide-react';
import { useRouter } from '../utils/router';
import { isReducedMotion } from '../utils/gsap';
import { WORLD_DIAL_CODES } from '../data/countryDialCodes';

const CYCLING_ROLES = [
  'Healthcare Professional',
  'B2B Decision-Maker',
  'Key Opinion Leader',
  'Patient Advisor',
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '1',
    title: 'Register Your Profile',
    description:
      'Complete your 2-minute profile with your role, specialty, and market.',
  },
  {
    step: '2',
    title: 'Match to Studies',
    description:
      'Review study topic, duration, and honorarium upfront before opting in.',
  },
  {
    step: '3',
    title: 'Share Insights & Earn',
    description:
      'Participate remotely on your schedule and receive prompt honorarium payout.',
  },
];

const AUDIENCE_CARDS = [
  {
    icon: Stethoscope,
    title: 'Healthcare & Life Sciences Professionals',
    description: 'Clinical practitioners and institutional decision-makers shaping patient care.',
    tags: ['GPs', 'Specialists', 'Surgeons', 'KOLs', '+3 Roles'],
  },
  {
    icon: Building2,
    title: 'B2B Executives & Industry Leaders',
    description: 'Senior commercial and technical leaders across 10 core enterprise sectors.',
    tags: ['Tech', 'BFSI', 'Telecom', 'Energy', '+6 Sectors'],
  },
  {
    icon: HeartPulse,
    title: 'Patients & Healthcare Stakeholders',
    description: 'Patients and caregivers sharing lived treatment and healthcare access experiences.',
    tags: ['Diagnosis', 'Adherence', 'Access', 'Caregivers'],
  },
];

const FIT_CHECKLIST = [
  'You hold verifiable professional, clinical, or lived experience in your domain',
  'You are based in any of our 19 GCC, Middle East, or Asia-Pacific markets',
  'You value honest, thoughtful feedback and respect study confidentiality',
  'Multilingual proficiency (English, Arabic, or regional APAC languages) expands study matches',
];

const COUNTRY_MARKETS = [
  // GCC & Middle East (8)
  {
    name: 'United Arab Emirates',
    shortName: 'UAE',
    iso: 'AE',
    region: 'GCC & Middle East',
    dialCode: '+971',
    sampleLocal: '50 123 4567',
    cities: ['Dubai', 'Sharjah', 'Al Ain', 'Ajman', 'Ras Al Khaimah'],
  },
  {
    name: 'Saudi Arabia',
    shortName: 'KSA',
    iso: 'SA',
    region: 'GCC & Middle East',
    dialCode: '+966',
    sampleLocal: '50 123 4567',
    cities: ['Riyadh', 'Jeddah', 'Dammam', 'Al Khobar', 'Makkah', 'Madinah'],
  },
  {
    name: 'Qatar',
    shortName: 'Qatar',
    iso: 'QA',
    region: 'GCC & Middle East',
    dialCode: '+974',
    sampleLocal: '5512 3456',
    cities: ['Doha', 'Lusail', 'Al Wakrah', 'Al Khor'],
  },
  {
    name: 'Kuwait',
    shortName: 'Kuwait',
    iso: 'KW',
    region: 'GCC & Middle East',
    dialCode: '+965',
    sampleLocal: '5012 3456',
    cities: ['Kuwait City', 'Salmiya', 'Hawalli', 'Al Ahmadi'],
  },
  {
    name: 'Bahrain',
    shortName: 'Bahrain',
    iso: 'BH',
    region: 'GCC & Middle East',
    dialCode: '+973',
    sampleLocal: '3612 3456',
    cities: ['Manama', 'Riffa', 'Muharraq', 'Isa Town'],
  },
  {
    name: 'Oman',
    shortName: 'Oman',
    iso: 'OM',
    region: 'GCC & Middle East',
    dialCode: '+968',
    sampleLocal: '9212 3456',
    cities: ['Muscat', 'Sohar', 'Salalah', 'Nizwa'],
  },
  {
    name: 'Egypt',
    shortName: 'Egypt',
    iso: 'EG',
    region: 'GCC & Middle East',
    dialCode: '+20',
    sampleLocal: '100 123 4567',
    cities: ['Cairo', 'New Cairo', 'Alexandria', 'Giza', 'Mansoura'],
  },
  {
    name: 'Jordan',
    shortName: 'Jordan',
    iso: 'JO',
    region: 'GCC & Middle East',
    dialCode: '+962',
    sampleLocal: '79 123 4567',
    cities: ['Amman', 'Irbid', 'Zarqa', 'Aqaba'],
  },
  // Asia-Pacific (11)
  {
    name: 'India',
    shortName: 'India',
    iso: 'IN',
    region: 'Asia-Pacific',
    dialCode: '+91',
    sampleLocal: '98765 43210',
    cities: ['Bengaluru', 'Mumbai', 'Delhi NCR', 'Chennai', 'Hyderabad', 'Pune'],
  },
  {
    name: 'Singapore',
    shortName: 'Singapore',
    iso: 'SG',
    region: 'Asia-Pacific',
    dialCode: '+65',
    sampleLocal: '8123 4567',
    cities: ['Central Region', 'Marina Bay', 'Jurong East', 'Tampines', 'Woodlands'],
  },
  {
    name: 'Malaysia',
    shortName: 'Malaysia',
    iso: 'MY',
    region: 'Asia-Pacific',
    dialCode: '+60',
    sampleLocal: '12 345 6789',
    cities: ['Kuala Lumpur', 'Selangor / Petaling Jaya', 'Penang', 'Johor Bahru'],
  },
  {
    name: 'Indonesia',
    shortName: 'Indonesia',
    iso: 'ID',
    region: 'Asia-Pacific',
    dialCode: '+62',
    sampleLocal: '812 3456 7890',
    cities: ['Jakarta', 'Surabaya', 'Bandung', 'Medan', 'Bali'],
  },
  {
    name: 'Thailand',
    shortName: 'Thailand',
    iso: 'TH',
    region: 'Asia-Pacific',
    dialCode: '+66',
    sampleLocal: '81 234 5678',
    cities: ['Bangkok', 'Chiang Mai', 'Chonburi / Pattaya', 'Phuket'],
  },
  {
    name: 'Vietnam',
    shortName: 'Vietnam',
    iso: 'VN',
    region: 'Asia-Pacific',
    dialCode: '+84',
    sampleLocal: '91 234 5678',
    cities: ['Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Can Tho'],
  },
  {
    name: 'Philippines',
    shortName: 'Philippines',
    iso: 'PH',
    region: 'Asia-Pacific',
    dialCode: '+63',
    sampleLocal: '917 123 4567',
    cities: ['Metro Manila', 'Makati / BGC', 'Cebu City', 'Davao City'],
  },
  {
    name: 'Australia',
    shortName: 'Australia',
    iso: 'AU',
    region: 'Asia-Pacific',
    dialCode: '+61',
    sampleLocal: '412 345 678',
    cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide'],
  },
  {
    name: 'New Zealand',
    shortName: 'New Zealand',
    iso: 'NZ',
    region: 'Asia-Pacific',
    dialCode: '+64',
    sampleLocal: '21 123 4567',
    cities: ['Auckland', 'Wellington', 'Christchurch', 'Hamilton'],
  },
  {
    name: 'South Korea',
    shortName: 'South Korea',
    iso: 'KR',
    region: 'Asia-Pacific',
    dialCode: '+82',
    sampleLocal: '10 1234 5678',
    cities: ['Seoul', 'Pangyo / Seongnam', 'Busan', 'Incheon', 'Daegu'],
  },
  {
    name: 'Japan',
    shortName: 'Japan',
    iso: 'JP',
    region: 'Asia-Pacific',
    dialCode: '+81',
    sampleLocal: '90 1234 5678',
    cities: ['Tokyo', 'Osaka', 'Yokohama', 'Nagoya', 'Fukuoka'],
  },
];

const DEFAULT_CITY_SUGGESTIONS = [
  { city: 'Dubai', country: 'United Arab Emirates' },
  { city: 'Riyadh', country: 'Saudi Arabia' },
  { city: 'Bengaluru', country: 'India' },
  { city: 'Mumbai', country: 'India' },
  { city: 'Singapore', country: 'Singapore' },
  { city: 'Doha', country: 'Qatar' },
  { city: 'Sydney', country: 'Australia' },
  { city: 'Tokyo', country: 'Japan' },
];

const GCC_COUNTRIES = COUNTRY_MARKETS.filter((c) => c.region === 'GCC & Middle East').map((c) => c.name);
const APAC_COUNTRIES = COUNTRY_MARKETS.filter((c) => c.region === 'Asia-Pacific').map((c) => c.name);
const PRIMARY_ISOS = new Set(COUNTRY_MARKETS.map((c) => c.iso));
const ALL_DIAL_OPTIONS = [
  ...COUNTRY_MARKETS.map((m) => ({ ...m, isPrimaryMarket: true })),
  ...WORLD_DIAL_CODES.filter((w) => !PRIMARY_ISOS.has(w.iso)).map((w) => ({
    ...w,
    shortName: w.name,
    isPrimaryMarket: false,
  })),
];

const PANEL_TRACKS = [
  {
    value: 'Healthcare Professional (HCP / KOL)',
    label: 'Healthcare Professional (HCP / KOL)',
    short: 'Physicians, pharmacists, clinical & hospital leaders',
    icon: Stethoscope,
  },
  {
    value: 'B2B Executive / Decision-Maker',
    label: 'B2B Executive / Decision-Maker',
    short: 'Enterprise leaders across 10 B2B industry sectors',
    icon: Building2,
  },
  {
    value: 'Patient / Caregiver',
    label: 'Patient / Caregiver',
    short: 'Lived care, diagnostic & therapy journey advisors',
    icon: HeartPulse,
  },
];

const SPECIALTY_OPTIONS = {
  'Healthcare Professional (HCP / KOL)': [
    'General Practitioner (GP)',
    'Specialist Physician',
    'Surgeon / Surgical Specialty',
    'Nursing & Allied Clinical Care',
    'Pharmacist / Clinical Pharmacy',
    'Hospital & Healthcare Administration',
    'Clinical Leader / Key Opinion Leader (KOL)',
    'Biotechnology & Pharmaceutical R&D',
    'Medical Devices & Diagnostics',
    'Public Health & Health Authorities',
  ],
  'B2B Executive / Decision-Maker': [
    'Technology & Software',
    'Financial Services',
    'Telecommunications',
    'Manufacturing',
    'Industrial Markets',
    'Logistics & Supply Chain',
    'Professional Services',
    'Government & Public Sector',
    'Education',
    'Energy & Infrastructure',
  ],
  'Patient / Caregiver': [
    'Chronic & Specialty Condition Experience',
    'Diagnostic & Treatment Journey',
    'Therapy Adherence & Medication Experience',
    'Medical Device & Digital Health User',
    'Primary Caregiver / Family Health Advisor',
    'Healthcare Accessibility & Care Experience',
  ],
};

const STUDY_FORMATS = [
  'Online Surveys (CAWI)',
  'Telephone Interviews (CATI)',
  'In-Depth Interviews (IDIs)',
  'Focus Groups (FGDs)',
  'KOL Consultations',
  'Online Communities',
];

const PANEL_FAQS = [
  {
    question: 'Is it free to join the Zivaro Research Panel?',
    answer:
      'Yes. Joining the Zivaro panel is completely free. As a legitimate market intelligence firm, we never charge panelists a registration fee or ask for payment to participate in studies.',
  },
  {
    question: 'How does compensation / honorarium work?',
    answer:
      'Every study invitation clearly states the topic, expected duration, and agreed honorarium upfront before you choose to participate. Honorariums depend on the study format and specialist depth, and are processed promptly after verified completion.',
  },
  {
    question: 'What types of research studies will I be invited to?',
    answer:
      'Depending on your profile, invitations may include online surveys (CAWI), telephone interviews (CATI), face-to-face discussions (CAPI), one-on-one In-Depth Interviews (IDIs), Focus Group Discussions (FGDs), Key Opinion Leader (KOL) consultations, or online research communities.',
  },
  {
    question: 'How does Zivaro verify Healthcare Professionals and B2B Executives?',
    answer:
      'To maintain enterprise research rigor for our pharmaceutical, medical device, and B2B clients, we verify professional credentials, clinical specialties, or corporate roles during onboarding and before sensitive studies.',
  },
  {
    question: 'Which countries and regions are eligible?',
    answer:
      'We actively recruit across 19 markets: the GCC & Middle East (UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman, Egypt, Jordan) and Asia-Pacific (India, Singapore, Malaysia, Indonesia, Thailand, Vietnam, Philippines, Australia, New Zealand, South Korea, Japan).',
  },
  {
    question: 'How often will I receive study invitations, and am I obligated to accept?',
    answer:
      'Invitation frequency depends on client demand in your specialty, industry, and market. Participation is always 100% voluntary—you review every study brief and decide whether to opt in.',
  },
  {
    question: 'How is my identity and personal data protected?',
    answer:
      'All research follows strict ESOMAR ethical standards and GDPR/CCPA data protection frameworks. Your responses are aggregated and anonymized for research analysis only—your name is never shared with clients without explicit consent, and your data is never sold.',
  },
];

const INITIAL_FORM_STATE = {
  fullName: '',
  email: '',
  countryCode: '+971',
  countryIso: 'AE',
  mobile: '',
  country: '',
  city: '',
  panelTrack: 'Healthcare Professional (HCP / KOL)',
  specialtyOrSector: '',
  jobTitle: '',
  yearsExperience: '',
  languages: '',
  studyFormats: [],
  referralSource: '',
  consent: false,
};

export default function JoinPanelPage() {
  const { navigate } = useRouter();
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleFading, setRoleFading] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submissionStatus, setSubmissionStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [submitError, setSubmitError] = useState('');

  const [dialMenuOpen, setDialMenuOpen] = useState(false);
  const [dialQuery, setDialQuery] = useState('');
  const [countryMenuOpen, setCountryMenuOpen] = useState(false);
  const [countryQuery, setCountryQuery] = useState('');
  const [cityMenuOpen, setCityMenuOpen] = useState(false);

  const dialMenuRef = useRef(null);
  const countryMenuRef = useRef(null);
  const cityMenuRef = useRef(null);

  useEffect(() => {
    document.title = 'Join Our Panel — Zivaro Global Research';
  }, []);

  useEffect(() => {
    const handleOutsideOrEsc = (e) => {
      if (e.type === 'keydown' && e.key === 'Escape') {
        setDialMenuOpen(false);
        setCountryMenuOpen(false);
        setCityMenuOpen(false);
        return;
      }
      if (e.type === 'mousedown') {
        if (dialMenuRef.current && !dialMenuRef.current.contains(e.target)) {
          setDialMenuOpen(false);
        }
        if (countryMenuRef.current && !countryMenuRef.current.contains(e.target)) {
          setCountryMenuOpen(false);
        }
        if (cityMenuRef.current && !cityMenuRef.current.contains(e.target)) {
          setCityMenuOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleOutsideOrEsc);
    document.addEventListener('keydown', handleOutsideOrEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideOrEsc);
      document.removeEventListener('keydown', handleOutsideOrEsc);
    };
  }, []);

  useEffect(() => {
    if (isReducedMotion()) return undefined;
    const interval = setInterval(() => {
      setRoleFading(true);
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % CYCLING_ROLES.length);
        setRoleFading(false);
      }, 280);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFieldChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) setSubmitError('');
  };

  const handleDialCodeSelect = (option) => {
    const matchedMarket = COUNTRY_MARKETS.find(
      (m) => m.iso === option.iso || (m.dialCode === option.dialCode && m.name === option.name)
    );
    setFormData((prev) => ({
      ...prev,
      countryCode: option.dialCode,
      countryIso: option.iso,
      country: !prev.country && matchedMarket ? matchedMarket.name : prev.country,
    }));
    setDialMenuOpen(false);
    setDialQuery('');
    setFieldErrors((prev) => ({
      ...prev,
      mobile: '',
      ...(matchedMarket ? { country: '' } : {}),
    }));
    if (submitError) setSubmitError('');
  };

  const handleCountrySelect = (countryObj) => {
    setFormData((prev) => {
      const nextCityValid = !prev.city || countryObj.cities.includes(prev.city);
      return {
        ...prev,
        country: countryObj.name,
        countryCode: countryObj.dialCode,
        countryIso: countryObj.iso,
        city: nextCityValid ? prev.city : '',
      };
    });
    setCountryMenuOpen(false);
    setCountryQuery('');
    setFieldErrors((prev) => ({ ...prev, country: '' }));
    if (submitError) setSubmitError('');
  };

  const handleCitySelect = (cityName, associatedCountryName) => {
    const matchedMarket = associatedCountryName
      ? COUNTRY_MARKETS.find((m) => m.name === associatedCountryName)
      : null;

    setFormData((prev) => ({
      ...prev,
      city: cityName,
      country: !prev.country && matchedMarket ? matchedMarket.name : prev.country,
      countryCode:
        !prev.country && matchedMarket ? matchedMarket.dialCode : prev.countryCode,
      countryIso:
        !prev.country && matchedMarket ? matchedMarket.iso : prev.countryIso,
    }));
    setCityMenuOpen(false);
    setFieldErrors((prev) => ({
      ...prev,
      city: '',
      ...(matchedMarket ? { country: '' } : {}),
    }));
    if (submitError) setSubmitError('');
  };

  const handleTrackSelect = (trackValue) => {
    setFormData((prev) => ({
      ...prev,
      panelTrack: trackValue,
      specialtyOrSector: '',
    }));
    setFieldErrors((prev) => ({ ...prev, panelTrack: '', specialtyOrSector: '' }));
  };

  const handleFormatToggle = (format) => {
    setFormData((prev) => {
      const exists = prev.studyFormats.includes(format);
      return {
        ...prev,
        studyFormats: exists
          ? prev.studyFormats.filter((f) => f !== format)
          : [...prev.studyFormats, format],
      };
    });
  };

  const formatCombinedMobile = () => {
    const localTrimmed = formData.mobile.trim();
    if (!localTrimmed) return '';
    if (localTrimmed.startsWith('+')) return localTrimmed;
    return `${formData.countryCode} ${localTrimmed}`.trim();
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = 'Please enter your full name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    const localDigits = formData.mobile.replace(/\D/g, '');
    if (!formData.countryCode || localDigits.length < 6) {
      errors.mobile = 'Please select a country code and enter a valid mobile number.';
    }
    if (!formData.country) errors.country = 'Please select your country or market.';
    if (!formData.city.trim()) errors.city = 'Please select or enter your city or region.';
    if (!formData.panelTrack) errors.panelTrack = 'Please select a panel track.';
    if (!formData.specialtyOrSector) {
      errors.specialtyOrSector = 'Please select your primary specialty or industry sector.';
    }
    if (!formData.consent) {
      errors.consent = 'Please confirm your consent to ESOMAR and GDPR/CCPA data storage terms.';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submissionStatus === 'sending') return;

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError('Please review the highlighted required fields before submitting.');
      return;
    }

    setSubmissionStatus('sending');
    setSubmitError('');

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      // Allow clean inline confirmation state if no Web3Forms key is provisioned locally
      setSubmissionStatus('success');
      return;
    }

    try {
      const payload = new FormData();
      payload.set('access_key', accessKey);
      payload.set('subject', `New Panel Registration: ${formData.panelTrack} — ${formData.fullName}`);
      payload.set('from_name', 'Zivaro Global Research Panel');
      payload.set('replyto', formData.email);
      payload.set('fullName', formData.fullName);
      payload.set('email', formData.email);
      payload.set('mobile', formatCombinedMobile());
      payload.set('country', formData.country);
      payload.set('city', formData.city);
      payload.set('panelTrack', formData.panelTrack);
      payload.set('specialtyOrSector', formData.specialtyOrSector);
      payload.set('jobTitle', formData.jobTitle || 'Not specified');
      payload.set('yearsExperience', formData.yearsExperience || 'Not specified');
      payload.set('languages', formData.languages || 'Not specified');
      payload.set(
        'studyFormats',
        formData.studyFormats.length > 0 ? formData.studyFormats.join(', ') : 'Any'
      );
      payload.set('referralSource', formData.referralSource || 'Not specified');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: payload,
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setSubmissionStatus('success');
      } else {
        console.error('Web3Forms panel registration failed:', data);
        setSubmitError(data.message || 'Unable to complete registration. Please try again.');
        setSubmissionStatus('error');
      }
    } catch (err) {
      console.error('Web3Forms panel registration network error:', err);
      setSubmitError('Network error while submitting your registration. Please try again.');
      setSubmissionStatus('error');
    }
  };

  const currentSpecialties = SPECIALTY_OPTIONS[formData.panelTrack] || [];
  const selectedMarket = COUNTRY_MARKETS.find((m) => m.name === formData.country) || null;
  const activeDialOption =
    ALL_DIAL_OPTIONS.find(
      (m) => m.iso === formData.countryIso && m.dialCode === formData.countryCode
    ) ||
    ALL_DIAL_OPTIONS.find((m) => m.dialCode === formData.countryCode) ||
    COUNTRY_MARKETS[0];

  const normalizedDialQuery = dialQuery.trim().toLowerCase();
  const filteredDialOptions = ALL_DIAL_OPTIONS.filter(
    (opt) =>
      !normalizedDialQuery ||
      opt.name.toLowerCase().includes(normalizedDialQuery) ||
      opt.shortName.toLowerCase().includes(normalizedDialQuery) ||
      opt.dialCode.toLowerCase().includes(normalizedDialQuery) ||
      opt.iso.toLowerCase().includes(normalizedDialQuery)
  );

  const normalizedCountryQuery = countryQuery.trim().toLowerCase();
  const filteredGccMarkets = COUNTRY_MARKETS.filter(
    (m) =>
      m.region === 'GCC & Middle East' &&
      (!normalizedCountryQuery ||
        m.name.toLowerCase().includes(normalizedCountryQuery) ||
        m.shortName.toLowerCase().includes(normalizedCountryQuery) ||
        m.dialCode.toLowerCase().includes(normalizedCountryQuery))
  );
  const filteredApacMarkets = COUNTRY_MARKETS.filter(
    (m) =>
      m.region === 'Asia-Pacific' &&
      (!normalizedCountryQuery ||
        m.name.toLowerCase().includes(normalizedCountryQuery) ||
        m.shortName.toLowerCase().includes(normalizedCountryQuery) ||
        m.dialCode.toLowerCase().includes(normalizedCountryQuery))
  );

  const cityBaseSuggestions = selectedMarket
    ? selectedMarket.cities.map((city) => ({ city, country: selectedMarket.name }))
    : DEFAULT_CITY_SUGGESTIONS;
  const normalizedCityQuery = formData.city.trim().toLowerCase();
  const filteredCitySuggestions = cityBaseSuggestions.filter(
    (item) =>
      !normalizedCityQuery ||
      item.city.toLowerCase().includes(normalizedCityQuery) ||
      item.country.toLowerCase().includes(normalizedCityQuery)
  );

  const inputBaseClass =
    'w-full rounded-xl border border-[#DCE3EC] bg-[#F6F8FB] px-4 py-3 text-[15px] text-[#0B1F3A] placeholder:text-[#64748B] focus:outline-none focus:border-[#C8A24D] focus:bg-white transition-colors';

  return (
    <div className="page-join-panel bg-white">
      {/* ========================================================
          SECTION 1: HERO BANNER (.zivaro-grad-feature + Diagonal Beams)
          ======================================================== */}
      <section
        className="relative overflow-hidden zivaro-grad-feature text-white"
        style={{
          paddingTop: 'calc(var(--head) + clamp(44px, 6vw, 76px))',
          paddingBottom: 'clamp(56px, 7vw, 92px)',
        }}
      >
        {/* Subtle Diagonal Beam Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden pointer-events-none z-0"
        >
          <div
            className="zivaro-feature-beam absolute -top-[18%] left-[26%] h-[145%] w-[30%] -skew-x-[26deg] bg-gradient-to-b from-white/[0.10] via-white/[0.03] to-transparent border-l border-white/15"
          />
          <div
            className="absolute -top-[18%] right-[8%] h-[145%] w-[16%] -skew-x-[26deg] bg-gradient-to-b from-[#DFBE6F]/22 via-[#C8A24D]/[0.06] to-transparent"
          />
        </div>

        <div className="wrap relative z-10">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C8A24D] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#C8A24D]" />
              ZIVARO EXPERT &amp; INSIGHTS PANEL · GCC · MIDDLE EAST · APAC
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-white tracking-tight leading-[1.08] mb-5">
              Share Your Expertise. Shape Healthcare &amp; Industry Decisions.
            </h1>

            <p className="text-lg sm:text-2xl font-semibold text-white/95 leading-snug mb-5">
              Join as a{' '}
              <span
                className="inline-block text-[#C8A24D] underline decoration-[#C8A24D]/50 underline-offset-4 transition-[opacity,transform] duration-300"
                style={{
                  opacity: roleFading ? 0 : 1,
                  transform: roleFading ? 'translateY(-4px)' : 'translateY(0)',
                }}
              >
                {CYCLING_ROLES[roleIndex]}
              </span>{' '}
              and contribute to high-impact studies.
            </p>

            <p className="text-sm sm:text-base text-[#DCE3EC] leading-relaxed max-w-2xl mb-8">
              Zivaro Global Research conducts quantitative and qualitative intelligence studies across 19 GCC, Middle East, and APAC markets. Register once, and our research team will invite you whenever a compensated study matches your expertise.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('panel-form')}
                className="px-6 py-3.5 rounded-xl bg-[#C8A24D] text-[#0B1F3A] font-bold text-sm hover:bg-[#DFBE6F] transition-colors inline-flex items-center gap-2 shadow-sm"
              >
                <span>Register Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('how-it-works')}
                className="px-6 py-3.5 rounded-xl border border-white/30 text-white font-semibold text-sm hover:border-[#C8A24D] hover:text-[#DFBE6F] transition-colors inline-flex items-center gap-2"
              >
                <span>How It Works</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2: HOW IT WORKS (#how-it-works, .zivaro-grad-mist)
          ======================================================== */}
      <section id="how-it-works" className="section zivaro-grad-mist">
        <div className="wrap">
          <div className="max-w-2xl mb-12">
            <span className="eyebrow !bg-white/85 border border-[#C8A24D]/35 mb-3">
              HOW IT WORKS
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight">
              Three Steps to Your First Research Study
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative bg-[#FFFFFF] border border-[#DCE3EC] border-t-2 border-t-[#0B1F3A] rounded-2xl p-7 pt-10 shadow-[0_14px_34px_-16px_rgba(11,31,58,0.12)]"
              >
                <div
                  aria-hidden="true"
                  className="absolute -top-5 left-6 w-10 h-10 rounded-full bg-[#0B1F3A] border-2 border-[#C8A24D] text-[#C8A24D] font-bold text-sm flex items-center justify-center shadow-sm"
                >
                  {item.step}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0B1F3A] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3: WHO WE LOOK FOR (.zivaro-grad-feature + Dark Glass)
          ======================================================== */}
      <section className="section zivaro-grad-feature relative overflow-hidden text-white">
        {/* Subtle Architectural Diagonal Beam */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden pointer-events-none z-0"
        >
          <div
            className="zivaro-feature-beam absolute -top-[18%] left-[16%] h-[145%] w-[32%] -skew-x-[26deg] bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-transparent border-l border-white/15"
          />
        </div>

        <div className="wrap relative z-10">
          <div className="max-w-2xl mb-10">
            <span className="eyebrow !bg-white/10 border border-[#C8A24D]/45 !text-[#F3D78B] mb-3">
              WHO CAN JOIN
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold !text-white tracking-tight">
              Voices That Drive Real-World Intelligence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {AUDIENCE_CARDS.map((card) => {
              const IconComp = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white/[0.08] backdrop-blur-md border border-white/15 hover:border-[#C8A24D]/60 transition-colors duration-300 rounded-2xl p-7 shadow-[0_18px_40px_-16px_rgba(4,12,26,0.45)] flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-[#C8A24D]/40 flex items-center justify-center text-[#F3D78B] mb-5">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold !text-white mb-2.5 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#DCE6F4] leading-relaxed mb-5">
                    {card.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-[#F3D78B]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dark Glass Fit Checklist */}
          <div className="rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/15 p-6 sm:p-8">
            <div className="text-xs font-bold uppercase tracking-widest text-[#F3D78B] mb-4">
              Panel Eligibility Highlights
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              {FIT_CHECKLIST.map((point) => (
                <div key={point} className="flex items-start gap-3 text-sm text-white font-medium">
                  <span className="w-2 h-2 bg-[#C8A24D] mt-2 shrink-0 rounded-[2px]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4: PANEL REGISTRATION FORM (#panel-form, .zivaro-grad-mist)
          ======================================================== */}
      <section id="panel-form" className="section zivaro-grad-mist">
        <div className="wrap">
          <div className="max-w-4xl mx-auto mb-8">
            <span className="eyebrow !bg-white/85 border border-[#C8A24D]/35 mb-3">
              JOIN THE PANEL
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-3">
              Register as a Zivaro Research Panelist
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-3xl">
              Your profile is stored securely by Zivaro Global Research solely to match you with relevant, compensated research studies. We never sell your personal data, and every study complies strictly with ESOMAR ethics and GDPR/CCPA data protection standards.
            </p>
          </div>

          <div className="bg-white border border-[#DCE3EC] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-20px_rgba(11,31,58,0.14)] max-w-4xl mx-auto">
            {submissionStatus === 'success' ? (
              <div className="rounded-2xl bg-[#0B1F3A] border border-[#1E3A5F] p-8 sm:p-10 text-center text-white">
                <div className="w-14 h-14 rounded-full bg-[#122B4D] border border-[#C8A24D] flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-7 h-7 text-[#C8A24D]" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#C8A24D] block mb-2">
                  Registration Confirmed
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  Welcome to the Zivaro Expert &amp; Insights Panel
                </h3>
                <p className="text-sm sm:text-base text-[#DCE3EC] max-w-xl mx-auto leading-relaxed mb-6">
                  Thank you, <span className="text-white font-semibold">{formData.fullName}</span>. Your{' '}
                  <span className="text-[#DFBE6F] font-semibold">{formData.panelTrack}</span> profile for{' '}
                  <span className="text-white font-semibold">{formData.country}</span> has been registered. Our panel operations team will reach out whenever a compensated study matches your expertise.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmissionStatus('idle');
                      setFormData(INITIAL_FORM_STATE);
                      setFieldErrors({});
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#C8A24D] text-[#0B1F3A] font-bold text-sm hover:bg-[#DFBE6F] transition-colors"
                  >
                    Register Another Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="px-5 py-2.5 rounded-xl border border-white/30 text-white font-semibold text-sm hover:border-[#C8A24D] transition-colors"
                  >
                    Return to Homepage
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 p-4 rounded-xl bg-[#F9F5EB] border border-[#C8A24D] text-[#0B1F3A] text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-[#8F6F28] shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Full Name */}
                <div>
                  <label htmlFor="panel-fullName" className="block text-sm font-semibold text-[#0B1F3A] mb-2">
                    Full Name <span className="text-[#8F6F28]">*</span>
                  </label>
                  <input
                    id="panel-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleFieldChange}
                    placeholder="Dr. / Mr. / Ms. Full Name"
                    className={inputBaseClass}
                  />
                  {fieldErrors.fullName && (
                    <p className="text-xs text-[#8F6F28] font-medium mt-1.5">{fieldErrors.fullName}</p>
                  )}
                </div>

                {/* Email & Mobile */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="panel-email" className="block text-sm font-semibold text-[#0B1F3A] mb-2">
                      Email Address <span className="text-[#8F6F28]">*</span>
                    </label>
                    <input
                      id="panel-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleFieldChange}
                      placeholder="name@organization.com"
                      className={inputBaseClass}
                    />
                    {fieldErrors.email && (
                      <p className="text-xs text-[#8F6F28] font-medium mt-1.5">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div ref={dialMenuRef} className="relative">
                    <label htmlFor="panel-mobile" className="block text-sm font-semibold text-[#0B1F3A] mb-2">
                      Mobile Number <span className="text-[#8F6F28]">*</span>
                    </label>
                    <div className="flex items-stretch rounded-xl border border-[#DCE3EC] bg-[#F6F8FB] focus-within:border-[#C8A24D] focus-within:bg-white transition-colors">
                      <button
                        type="button"
                        onClick={() => {
                          setDialMenuOpen((prev) => !prev);
                          setCountryMenuOpen(false);
                          setCityMenuOpen(false);
                        }}
                        aria-haspopup="listbox"
                        aria-expanded={dialMenuOpen}
                        className="inline-flex items-center gap-1.5 px-3.5 py-3 border-r border-[#DCE3EC] bg-[#FFFFFF] hover:bg-[#F9F5EB] text-[#0B1F3A] text-sm font-semibold rounded-l-xl shrink-0 transition-colors"
                      >
                        <span className="text-[11px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#0B1F3A] text-[#C8A24D]">
                          {activeDialOption.iso}
                        </span>
                        <span>{formData.countryCode}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#475569] transition-transform duration-150 ${
                            dialMenuOpen ? 'rotate-180 text-[#8F6F28]' : ''
                          }`}
                        />
                      </button>
                      <input
                        id="panel-mobile"
                        name="mobile"
                        type="tel"
                        required
                        value={formData.mobile}
                        onChange={handleFieldChange}
                        placeholder={selectedMarket ? selectedMarket.sampleLocal : activeDialOption.sampleLocal || '50 123 4567'}
                        className="w-full min-w-0 bg-transparent px-3.5 py-3 text-[15px] text-[#0B1F3A] placeholder:text-[#64748B] focus:outline-none rounded-r-xl"
                      />
                    </div>

                    {/* Searchable Country Calling Code Menu (All World Country Codes) */}
                    {dialMenuOpen && (
                      <div
                        role="listbox"
                        aria-label="Select country calling code"
                        className="absolute left-0 right-0 z-30 mt-2 rounded-xl border border-[#DCE3EC] bg-white shadow-xl overflow-hidden"
                      >
                        <div className="p-2.5 border-b border-[#DCE3EC] bg-[#F6F8FB] flex items-center gap-2">
                          <Search className="w-4 h-4 text-[#475569] shrink-0" />
                          <input
                            type="text"
                            value={dialQuery}
                            onChange={(e) => setDialQuery(e.target.value)}
                            placeholder="Search all country codes (e.g., UAE, India, +44, US)..."
                            className="w-full bg-transparent text-sm text-[#0B1F3A] placeholder:text-[#64748B] focus:outline-none"
                            autoFocus
                          />
                          {dialQuery && (
                            <button
                              type="button"
                              onClick={() => setDialQuery('')}
                              className="text-[#475569] hover:text-[#0B1F3A]"
                              aria-label="Clear dial code search"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        <div className="max-h-64 overflow-y-auto divide-y divide-[#F6F8FB]">
                          {filteredDialOptions.length === 0 ? (
                            <div className="px-4 py-3 text-xs text-[#475569]">
                              No matching country code found.
                            </div>
                          ) : (
                            filteredDialOptions.map((opt) => {
                              const isSelected =
                                formData.countryIso === opt.iso &&
                                formData.countryCode === opt.dialCode;
                              return (
                                <button
                                  key={`${opt.iso}-${opt.dialCode}`}
                                  type="button"
                                  onClick={() => handleDialCodeSelect(opt)}
                                  className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                                    isSelected
                                      ? 'bg-[#F9F5EB] text-[#0B1F3A] font-semibold'
                                      : 'text-[#0B1F3A] hover:bg-[#F6F8FB]'
                                  }`}
                                >
                                  <span className="flex items-center gap-2.5 min-w-0">
                                    <span className="text-[11px] font-bold uppercase px-1.5 py-0.5 rounded bg-[#0B1F3A] text-[#C8A24D] shrink-0">
                                      {opt.iso}
                                    </span>
                                    <span className="truncate">{opt.name}</span>
                                  </span>
                                  <span className="flex items-center gap-2 shrink-0 ml-2">
                                    <span className="font-mono text-xs font-bold text-[#8F6F28]">
                                      {opt.dialCode}
                                    </span>
                                    {isSelected && (
                                      <Check className="w-3.5 h-3.5 text-[#8F6F28]" />
                                    )}
                                  </span>
                                </button>
                              );
                            })
                          )}
                        </div>
                      </div>
                    )}

                    {fieldErrors.mobile && (
                      <p className="text-xs text-[#8F6F28] font-medium mt-1.5">{fieldErrors.mobile}</p>
                    )}
                  </div>
                </div>

                {/* Country / Market & City / Region */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div ref={countryMenuRef} className="relative">
                    <label htmlFor="panel-country-btn" className="block text-sm font-semibold text-[#0B1F3A] mb-2">
                      Country / Market <span className="text-[#8F6F28]">*</span>
                    </label>
                    <button
                      id="panel-country-btn"
                      type="button"
                      onClick={() => {
                        setCountryMenuOpen((prev) => !prev);
                        setDialMenuOpen(false);
                        setCityMenuOpen(false);
                      }}
                      aria-haspopup="listbox"
                      aria-expanded={countryMenuOpen}
                      className={`${inputBaseClass} flex items-center justify-between gap-2 text-left`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Globe className="w-4 h-4 text-[#8F6F28] shrink-0" />
                        <span className={`truncate ${formData.country ? 'text-[#0B1F3A] font-medium' : 'text-[#64748B]'}`}>
                          {formData.country || 'Select your country / market...'}
                        </span>
                      </span>
                      <span className="flex items-center gap-2 shrink-0">
                        {selectedMarket && (
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F9F5EB] border border-[#DCE3EC] text-[#8F6F28]">
                            {selectedMarket.dialCode}
                          </span>
                        )}
                        <ChevronDown
                          className={`w-4 h-4 text-[#475569] transition-transform duration-150 ${
                            countryMenuOpen ? 'rotate-180 text-[#8F6F28]' : ''
                          }`}
                        />
                      </span>
                    </button>

                    {/* Searchable Country / Market Dropdown Menu (GCC + APAC) */}
                    {countryMenuOpen && (
                      <div
                        role="listbox"
                        aria-label="Select country or market"
                        className="absolute left-0 right-0 z-30 mt-2 rounded-xl border border-[#DCE3EC] bg-white shadow-xl overflow-hidden"
                      >
                        <div className="p-2.5 border-b border-[#DCE3EC] bg-[#F6F8FB] flex items-center gap-2">
                          <Search className="w-4 h-4 text-[#475569] shrink-0" />
                          <input
                            type="text"
                            value={countryQuery}
                            onChange={(e) => setCountryQuery(e.target.value)}
                            placeholder="Search 19 GCC &amp; APAC countries..."
                            className="w-full bg-transparent text-sm text-[#0B1F3A] placeholder:text-[#64748B] focus:outline-none"
                            autoFocus
                          />
                          {countryQuery && (
                            <button
                              type="button"
                              onClick={() => setCountryQuery('')}
                              className="text-[#475569] hover:text-[#0B1F3A]"
                              aria-label="Clear country search"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        <div className="max-h-64 overflow-y-auto">
                          {filteredGccMarkets.length === 0 && filteredApacMarkets.length === 0 ? (
                            <div className="px-4 py-3 text-xs text-[#475569]">
                              No matching country in our 19 active markets.
                            </div>
                          ) : (
                            <>
                              {filteredGccMarkets.length > 0 && (
                                <div>
                                  <div className="px-4 py-2 bg-[#F6F8FB] text-[11px] font-bold uppercase tracking-wider text-[#8F6F28] border-b border-[#DCE3EC]">
                                    GCC &amp; Middle East ({filteredGccMarkets.length})
                                  </div>
                                  {filteredGccMarkets.map((market) => {
                                    const isSelected = formData.country === market.name;
                                    return (
                                      <button
                                        key={market.name}
                                        type="button"
                                        onClick={() => handleCountrySelect(market)}
                                        className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                                          isSelected
                                            ? 'bg-[#F9F5EB] text-[#0B1F3A] font-semibold'
                                            : 'text-[#0B1F3A] hover:bg-[#F6F8FB]'
                                        }`}
                                      >
                                        <span>{market.name}</span>
                                        <span className="flex items-center gap-2">
                                          <span className="text-xs font-mono text-[#475569]">
                                            {market.dialCode}
                                          </span>
                                          {isSelected && <Check className="w-4 h-4 text-[#8F6F28]" />}
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                              {filteredApacMarkets.length > 0 && (
                                <div>
                                  <div className="px-4 py-2 bg-[#F6F8FB] text-[11px] font-bold uppercase tracking-wider text-[#8F6F28] border-y border-[#DCE3EC]">
                                    Asia-Pacific ({filteredApacMarkets.length})
                                  </div>
                                  {filteredApacMarkets.map((market) => {
                                    const isSelected = formData.country === market.name;
                                    return (
                                      <button
                                        key={market.name}
                                        type="button"
                                        onClick={() => handleCountrySelect(market)}
                                        className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                                          isSelected
                                            ? 'bg-[#F9F5EB] text-[#0B1F3A] font-semibold'
                                            : 'text-[#0B1F3A] hover:bg-[#F6F8FB]'
                                        }`}
                                      >
                                        <span>{market.name}</span>
                                        <span className="flex items-center gap-2">
                                          <span className="text-xs font-mono text-[#475569]">
                                            {market.dialCode}
                                          </span>
                                          {isSelected && <Check className="w-4 h-4 text-[#8F6F28]" />}
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    )}

                    {fieldErrors.country && (
                      <p className="text-xs text-[#8F6F28] font-medium mt-1.5">{fieldErrors.country}</p>
                    )}
                  </div>

                  <div ref={cityMenuRef} className="relative">
                    <label htmlFor="panel-city" className="block text-sm font-semibold text-[#0B1F3A] mb-2">
                      City / Region <span className="text-[#8F6F28]">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <MapPin className="w-4 h-4 text-[#8F6F28] absolute left-3.5 pointer-events-none" />
                      <input
                        id="panel-city"
                        name="city"
                        type="text"
                        required
                        autoComplete="off"
                        value={formData.city}
                        onFocus={() => {
                          setCityMenuOpen(true);
                          setDialMenuOpen(false);
                          setCountryMenuOpen(false);
                        }}
                        onChange={(e) => {
                          handleFieldChange(e);
                          setCityMenuOpen(true);
                        }}
                        placeholder={
                          selectedMarket
                            ? `e.g., ${selectedMarket.cities.slice(0, 3).join(', ')}`
                            : 'e.g., Dubai, Riyadh, Bengaluru, Singapore'
                        }
                        className="w-full rounded-xl border border-[#DCE3EC] bg-[#F6F8FB] pl-10 pr-10 py-3 text-[15px] text-[#0B1F3A] placeholder:text-[#64748B] focus:outline-none focus:border-[#C8A24D] focus:bg-white transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setCityMenuOpen((prev) => !prev);
                          setDialMenuOpen(false);
                          setCountryMenuOpen(false);
                        }}
                        aria-label="Toggle city suggestions menu"
                        className="absolute right-2.5 p-1 rounded-lg text-[#475569] hover:text-[#0B1F3A] hover:bg-[#DCE3EC]/40 transition-colors"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-150 ${
                            cityMenuOpen ? 'rotate-180 text-[#8F6F28]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {/* City / Region Suggestion Dropdown Menu */}
                    {cityMenuOpen && (
                      <div
                        role="listbox"
                        aria-label="Suggested cities and regions"
                        className="absolute left-0 right-0 z-30 mt-2 rounded-xl border border-[#DCE3EC] bg-white shadow-xl overflow-hidden"
                      >
                        <div className="px-4 py-2 bg-[#F6F8FB] border-b border-[#DCE3EC] flex items-center justify-between">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8F6F28]">
                            {selectedMarket
                              ? `Suggested Cities in ${selectedMarket.name}`
                              : 'Suggested Key Research Hubs'}
                          </span>
                          <span className="text-[11px] text-[#475569]">Or type any city</span>
                        </div>
                        <div className="max-h-56 overflow-y-auto divide-y divide-[#F6F8FB]">
                          {filteredCitySuggestions.map((item) => {
                            const isSelected =
                              formData.city.trim().toLowerCase() === item.city.toLowerCase();
                            return (
                              <button
                                key={`${item.country}-${item.city}`}
                                type="button"
                                onClick={() => handleCitySelect(item.city, item.country)}
                                className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                                  isSelected
                                    ? 'bg-[#F9F5EB] text-[#0B1F3A] font-semibold'
                                    : 'text-[#0B1F3A] hover:bg-[#F6F8FB]'
                                }`}
                              >
                                <span className="flex items-center gap-2">
                                  <MapPin className="w-3.5 h-3.5 text-[#8F6F28] shrink-0" />
                                  <span>{item.city}</span>
                                </span>
                                <span className="flex items-center gap-2">
                                  {!selectedMarket && (
                                    <span className="text-xs text-[#475569]">{item.country}</span>
                                  )}
                                  {isSelected && <Check className="w-4 h-4 text-[#8F6F28]" />}
                                </span>
                              </button>
                            );
                          })}
                          {formData.city.trim() &&
                            !filteredCitySuggestions.some(
                              (item) =>
                                item.city.toLowerCase() === formData.city.trim().toLowerCase()
                            ) && (
                              <button
                                type="button"
                                onClick={() => setCityMenuOpen(false)}
                                className="w-full flex items-center justify-between px-4 py-2.5 text-left text-sm bg-[#F9F5EB]/60 text-[#0B1F3A] hover:bg-[#F9F5EB] transition-colors"
                              >
                                <span>
                                  Use custom city:{' '}
                                  <strong className="text-[#0B1F3A]">{formData.city.trim()}</strong>
                                </span>
                                <Check className="w-4 h-4 text-[#8F6F28]" />
                              </button>
                            )}
                        </div>
                      </div>
                    )}

                    {fieldErrors.city && (
                      <p className="text-xs text-[#8F6F28] font-medium mt-1.5">{fieldErrors.city}</p>
                    )}
                  </div>
                </div>

                {/* Panel Track (Selectable Cards) */}
                <div>
                  <span className="block text-sm font-semibold text-[#0B1F3A] mb-2.5">
                    Panel Track <span className="text-[#8F6F28]">*</span>
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {PANEL_TRACKS.map((track) => {
                      const IconComp = track.icon;
                      const isSelected = formData.panelTrack === track.value;
                      return (
                        <button
                          key={track.value}
                          type="button"
                          onClick={() => handleTrackSelect(track.value)}
                          className={`text-left p-4 rounded-xl border transition-colors duration-200 flex flex-col gap-2 ${
                            isSelected
                              ? 'bg-[#0B1F3A] border-[#C8A24D] text-white shadow-sm'
                              : 'bg-[#F6F8FB] border-[#DCE3EC] text-[#0B1F3A] hover:border-[#C8A24D]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <IconComp className={`w-4 h-4 ${isSelected ? 'text-[#C8A24D]' : 'text-[#8F6F28]'}`} />
                            <span
                              className={`w-2 h-2 rounded-full ${
                                isSelected ? 'bg-[#C8A24D]' : 'bg-[#DCE3EC]'
                              }`}
                            />
                          </div>
                          <div className={`text-sm font-bold leading-snug ${isSelected ? 'text-white' : 'text-[#0B1F3A]'}`}>
                            {track.label}
                          </div>
                          <div className={`text-xs leading-snug ${isSelected ? 'text-[#DCE3EC]' : 'text-[#475569]'}`}>
                            {track.short}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dynamic Primary Specialty or Industry Sector */}
                <div>
                  <label htmlFor="panel-specialty" className="block text-sm font-semibold text-[#0B1F3A] mb-2">
                    Primary Specialty or Industry Sector <span className="text-[#8F6F28]">*</span>
                  </label>
                  <select
                    id="panel-specialty"
                    name="specialtyOrSector"
                    required
                    value={formData.specialtyOrSector}
                    onChange={handleFieldChange}
                    className={inputBaseClass}
                  >
                    <option value="">
                      Select specialty or sector ({formData.panelTrack})...
                    </option>
                    {currentSpecialties.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.specialtyOrSector && (
                    <p className="text-xs text-[#8F6F28] font-medium mt-1.5">
                      {fieldErrors.specialtyOrSector}
                    </p>
                  )}
                </div>

                {/* Job Title / Clinical Role & Years of Experience */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="panel-jobTitle" className="block text-sm font-semibold text-[#0B1F3A] mb-2">
                      Job Title / Clinical Role
                    </label>
                    <input
                      id="panel-jobTitle"
                      name="jobTitle"
                      type="text"
                      value={formData.jobTitle}
                      onChange={handleFieldChange}
                      placeholder="e.g., Consultant Cardiologist / VP Procurement"
                      className={inputBaseClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="panel-experience" className="block text-sm font-semibold text-[#0B1F3A] mb-2">
                      Years of Experience
                    </label>
                    <select
                      id="panel-experience"
                      name="yearsExperience"
                      value={formData.yearsExperience}
                      onChange={handleFieldChange}
                      className={inputBaseClass}
                    >
                      <option value="">Select experience...</option>
                      <option value="Under 3 years">Under 3 years</option>
                      <option value="3–5 years">3–5 years</option>
                      <option value="6–10 years">6–10 years</option>
                      <option value="10+ years">10+ years</option>
                    </select>
                  </div>
                </div>

                {/* Languages Spoken & Referral Source */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="panel-languages" className="block text-sm font-semibold text-[#0B1F3A] mb-2">
                      Languages Spoken
                    </label>
                    <input
                      id="panel-languages"
                      name="languages"
                      type="text"
                      value={formData.languages}
                      onChange={handleFieldChange}
                      placeholder="e.g., English, Arabic, Hindi, Bahasa, Japanese"
                      className={inputBaseClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="panel-referral" className="block text-sm font-semibold text-[#0B1F3A] mb-2">
                      How did you hear about Zivaro?
                    </label>
                    <select
                      id="panel-referral"
                      name="referralSource"
                      value={formData.referralSource}
                      onChange={handleFieldChange}
                      className={inputBaseClass}
                    >
                      <option value="">Select an option...</option>
                      <option value="LinkedIn">LinkedIn</option>
                      <option value="Search Engine">Search Engine</option>
                      <option value="Colleague / Referral">Colleague / Referral</option>
                      <option value="Direct Invitation">Direct Invitation</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Preferred Study Formats */}
                <div>
                  <span className="block text-sm font-semibold text-[#0B1F3A] mb-2.5">
                    Preferred Study Formats
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {STUDY_FORMATS.map((fmt) => {
                      const checked = formData.studyFormats.includes(fmt);
                      return (
                        <label
                          key={fmt}
                          className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs sm:text-[13px] font-medium cursor-pointer transition-colors ${
                            checked
                              ? 'bg-[#F9F5EB] border-[#C8A24D] text-[#0B1F3A]'
                              : 'bg-[#F6F8FB] border-[#DCE3EC] text-[#475569] hover:border-[#C8A24D]/60'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleFormatToggle(fmt)}
                            className="w-4 h-4 accent-[#0B1F3A] rounded"
                          />
                          <span>{fmt}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Consent Checkbox */}
                <div className="pt-2">
                  <label className="flex items-start gap-3 p-4 rounded-xl bg-[#F6F8FB] border border-[#DCE3EC] cursor-pointer">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleFieldChange}
                      required
                      className="w-4 h-4 mt-0.5 accent-[#0B1F3A] shrink-0"
                    />
                    <span className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                      I agree that Zivaro Global Research may securely store my profile and contact me about relevant, compensated market research studies in compliance with ESOMAR guidelines and GDPR/CCPA privacy standards. <span className="text-[#8F6F28] font-bold">*</span>
                    </span>
                  </label>
                  {fieldErrors.consent && (
                    <p className="text-xs text-[#8F6F28] font-medium mt-1.5">{fieldErrors.consent}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submissionStatus === 'sending'}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#0B1F3A] text-white font-semibold text-sm border border-transparent hover:border-[#C8A24D] transition-colors duration-200 inline-flex items-center justify-center gap-2.5 shadow-sm disabled:opacity-70"
                  >
                    <UserPlus className="w-4 h-4 text-[#C8A24D]" />
                    <span>
                      {submissionStatus === 'sending' ? 'Submitting Registration...' : 'Submit Panel Registration'}
                    </span>
                    <Send className="w-4 h-4 text-[#C8A24D]" />
                  </button>

                  <div className="flex items-center gap-2 text-xs text-[#475569]">
                    <ShieldCheck className="w-4 h-4 text-[#8F6F28] shrink-0" />
                    <span>ESOMAR · GDPR · CCPA Protected</span>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 5: PRE-SIGNUP SUPPORT STRIP (Full-Bleed .zivaro-grad-gold)
          ======================================================== */}
      <section className="py-12 zivaro-grad-gold border-y border-[#C8A24D]/45">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-[#0B1F3A]">
            <div className="max-w-xl">
              <h3 className="text-xl sm:text-2xl font-bold text-[#0B1F3A] mb-1.5">
                Questions before you register?
              </h3>
              <p className="text-sm text-[#0B1F3A]/85 font-medium leading-relaxed">
                Speak with our research operations team about study formats, verification, and honorariums.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#0B1F3A] text-white hover:bg-[#163A6B] font-semibold text-sm transition-colors inline-flex items-center gap-2 shadow-sm"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 text-[#C8A24D]" />
              </a>

              <a
                href="tel:+919962341868"
                className="px-4 py-2.5 rounded-xl bg-white/85 border border-[#0B1F3A]/20 hover:border-[#0B1F3A] text-[#0B1F3A] font-mono text-xs sm:text-[13px] font-semibold transition-colors inline-flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#8F6F28]" />
                <span>+91 9962341868</span>
              </a>

              <a
                href="mailto:sales@zivaroresearch.com"
                className="px-4 py-2.5 rounded-xl bg-white/85 border border-[#0B1F3A]/20 hover:border-[#0B1F3A] text-[#0B1F3A] text-xs sm:text-[13px] font-semibold transition-colors inline-flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5 text-[#8F6F28]" />
                <span>sales@zivaroresearch.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 6: PANEL FAQS (#FFFFFF with subtle #F6F8FB expanded states)
          ======================================================== */}
      <section className="section bg-[#FFFFFF]">
        <div className="wrap">
          <div className="max-w-3xl mx-auto">
            <div className="mb-10 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8F6F28] block mb-2">
                COMMON QUESTIONS
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3.5">
              {PANEL_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className={`border rounded-2xl overflow-hidden transition-colors ${
                      isOpen
                        ? 'bg-[#F6F8FB] border-[#C8A24D]/60 shadow-sm'
                        : 'bg-[#FFFFFF] border-[#DCE3EC]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F6F8FB] transition-colors"
                    >
                      <span className="text-sm sm:text-base font-bold text-[#0B1F3A]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#8F6F28]' : 'text-[#475569]'
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-2 text-sm text-[#475569] leading-relaxed bg-[#F6F8FB] border-t border-[#DCE3EC]/70">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
