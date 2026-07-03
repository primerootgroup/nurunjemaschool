import React, { useState } from 'react';
import { BookOpen, Award, CheckCircle2, Shield, Phone, Mail, ArrowRight, MessageSquare, Menu, X, Calendar, MapPin, Building2, HelpCircle, Star, Send, Camera, Upload } from 'lucide-react';
import { MockDatabase } from '../lib/mockDb';
import { Application } from '../types';
// @ts-ignore
import schoolHeroBackground from '../assets/images/school_hero_background_1782971768335.jpg';
// @ts-ignore
import crestLogo from '../assets/images/logo.jpg';
// @ts-ignore
import galleryImg1 from '../assets/images/img1.jpg';
// @ts-ignore
import galleryImg2 from '../assets/images/img2.jpg';
// @ts-ignore
import galleryImg4 from '../assets/images/img4.jpg';
// @ts-ignore
import galleryImg5 from '../assets/images/img5.jpg';
// @ts-ignore
import galleryImg6 from '../assets/images/img6.jpg';
// @ts-ignore
import galleryImg7 from '../assets/images/img7.jpg';


interface PublicWebsiteProps {
  onNavigateToPortal: () => void;
}

export default function PublicWebsite({ onNavigateToPortal }: PublicWebsiteProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'nursery' | 'primary' | 'secondary'>('all');

  // Application Form State
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female'>('Male');
  const [dob, setDob] = useState('');
  const [previousSchool, setPreviousSchool] = useState('');
  const [classApplying, setClassApplying] = useState('Baby Class');
  const [address, setAddress] = useState('');
  const [birthCertUploaded, setBirthCertUploaded] = useState(false);
  const [photoUploaded, setPhotoUploaded] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Quick stats
  const stats = [
    { label: 'NECTA National Pass Rate', value: '100%', icon: Award, color: 'text-yellow-500' },
    { label: 'Total Enrolled Students', value: '1,200+', icon: BookOpen, color: 'text-blue-600' },
    { label: 'Professional Faculty', value: '85+', icon: Shield, color: 'text-green-600' },
  ];

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    const newApp: Application = {
      id: `APP/2026/${Math.floor(100 + Math.random() * 900)}`,
      studentName,
      parentName,
      phone,
      email,
      gender,
      dob,
      previousSchool,
      classApplying,
      address,
      birthCertUrl: birthCertUploaded ? '/custom_birth_certificate.pdf' : '',
      photoUrl: photoUploaded ? 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150' : '',
      status: 'Pending',
      dateApplied: new Date().toISOString().split('T')[0]
    };

    const currentApps = MockDatabase.getApplications();
    MockDatabase.saveApplications([newApp, ...currentApps]);

    setFormSubmitted(true);
    // Reset form
    setStudentName('');
    setParentName('');
    setPhone('');
    setEmail('');
    setDob('');
    setPreviousSchool('');
    setAddress('');
    setBirthCertUploaded(false);
    setPhotoUploaded(false);
  };

  const faqs = [
    { q: "Is Nuru Njema a day or boarding school?", a: "Nuru Njema Schools accommodates both day and boarding students. We provide standard boarding facilities for Primary (from Standard III) and Secondary (Forms I - IV) levels with high-quality hostel care." },
    { q: "What is the Nuru Njema school curriculum?", a: "We strictly follow the Tanzania Institute of Education (TIE) curriculum. Additionally, we offer intensive computer literacy (ICT) courses, environmental education, and character building." },
    { q: "How can I check my child's term progress?", a: "Parents have a dedicated Parent Portal. You can log in using your child's Admission Number and a secure password to download electronic report cards, view daily attendance, monitor assignments, and view fees balance." },
    { q: "Where is Nuru Njema School located?", a: "We are located in a peaceful, spacious campus in Dar es Salaam, Tanzania, with secure school transport routes across the city." }
  ];

  const galleryItems = [
    { src: galleryImg1, caption: 'Student Organic Agriculture Block', category: 'farm' },
    { src: galleryImg2, caption: 'Environmental Gardening Activities', category: 'activity' },
    { src: galleryImg4, caption: 'Delightful Nursery Swings Recreation', category: 'nursery' },
    { src: galleryImg5, caption: 'Outdoor Physical Play & Peer Bonding', category: 'play' },
    { src: galleryImg6, caption: 'Primary English Medium Literacy Lecture', category: 'classroom' },
    { src: galleryImg7, caption: 'Safe Nursery Playground and Infrastructure', category: 'playground' }
  ];


  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen flex flex-col font-sans">
      {/* HEADER SECTION */}
      <header className="sticky top-0 z-50 bg-white text-slate-800 shadow-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
              <img 
              src={crestLogo} 
              alt="Nuru Njema Crest" 
              className="h-14 w-auto rounded-md border border-slate-200"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="block text-lg font-black tracking-tight text-[#0B1E36] sm:text-xl">NURU NJEMA SCHOOLS</span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-seablue-600">Education is the Future</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8 text-sm font-semibold">
            <a href="#about" className="text-slate-600 hover:text-seablue-600 transition">About Us</a>
            <a href="#programs" className="text-slate-600 hover:text-seablue-600 transition">Programs</a>
            <a href="#admissions" className="text-slate-600 hover:text-seablue-600 transition">Admissions</a>
            <a href="#facilities" className="text-slate-600 hover:text-seablue-600 transition">Facilities</a>
            <a href="#gallery" className="text-slate-600 hover:text-seablue-600 transition">Gallery</a>
            <a href="#contact" className="text-slate-600 hover:text-seablue-600 transition">Contact</a>
            <button 
              onClick={onNavigateToPortal}
              id="header_portal_login_btn"
              className="bg-seablue-600 text-white font-extrabold px-5 py-2.5 rounded-md hover:bg-seablue-500 transition-all flex items-center space-x-2 shadow-lg shadow-seablue-600/15 cursor-pointer"
            >
              <span>Portal Login</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </nav>

          {/* Mobile menu button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="lg:hidden text-slate-700 p-1 hover:text-seablue-600 transition"
          >
            {mobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-3 shadow-inner">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-600 font-medium hover:text-seablue-600">About Us</a>
            <a href="#programs" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-600 font-medium hover:text-seablue-600">Programs</a>
            <a href="#admissions" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-600 font-medium hover:text-seablue-600">Admissions</a>
            <a href="#facilities" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-600 font-medium hover:text-seablue-600">Facilities</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-600 font-medium hover:text-seablue-600">Gallery</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-600 font-medium hover:text-seablue-600">Contact</a>
            <button 
              onClick={() => { setMobileMenuOpen(false); onNavigateToPortal(); }}
              className="w-full bg-seablue-600 text-white font-bold py-3 rounded-md hover:bg-seablue-500 transition shadow-sm"
            >
              Portal Login
            </button>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative bg-[#0B1E36] text-white overflow-hidden py-16 lg:py-28">
        <div className="absolute inset-0 opacity-70">
          <img 
            src={schoolHeroBackground} 
            alt="School Banner Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Professional dark-to-light-sea gradient overlay to guarantee perfect scannability & high contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E36] via-seablue-950/90 to-seablue-900/60 mix-blend-multiply"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-seablue-500/10 border border-seablue-400/30 text-seablue-300 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-seablue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-seablue-400"></span>
              </span>
              <span>Admissions Open for Term II, 2026</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              A Premium Foundation for <span className="text-lightblue-300 underline decoration-seablue-400/50">Elite Leaders</span>
            </h1>
            <p className="text-slate-200 text-lg max-w-2xl leading-relaxed">
              At Nuru Njema Schools, we blend rigorous academic discipline with rich extracurricular modules in environmental science, organic agriculture, and advanced computer literacy. Welcoming Nursery, Primary, and Secondary pupils.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="#admissions" 
                className="bg-seablue-500 text-white font-bold px-8 py-4 rounded-md shadow-lg shadow-seablue-500/20 hover:bg-seablue-400 transition transform hover:-translate-y-0.5 text-center cursor-pointer"
              >
                Apply Now
              </a>
              <a 
                href="#programs" 
                className="border-2 border-seablue-400 hover:border-seablue-300 text-white font-semibold px-8 py-4 rounded-md hover:text-seablue-300 transition text-center"
              >
                Explore Programs
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center">
            {/* Elegant Shield Frame with Images */}
            <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden border-4 border-seablue-400/80 shadow-2xl shadow-seablue-500/10">
              <img 
                src={galleryImg1} 
                alt="Pupils Gardening" 
                className="w-full h-full object-cover hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 text-white">
                <p className="text-sm font-semibold text-seablue-300">Holistic Enrichment</p>
                <p className="text-xs text-slate-200">Experiential organic farming instruction teaches young learners ecological science directly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="bg-white py-12 border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {stats.map((s, i) => (
              <div key={i} className="flex flex-col items-center p-6 bg-slate-50 rounded-xl hover:shadow-md transition">
                <s.icon className={`h-10 w-10 mb-4 ${s.color}`} />
                <span className="text-4xl font-extrabold text-[#0B1E36]">{s.value}</span>
                <span className="text-sm text-slate-500 mt-2 font-medium">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT, WHY US & CORE PHILOSOPHY */}
      <section id="about" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-[#0B1E36]/10 text-[#0B1E36] font-bold text-xs uppercase px-3 py-1 rounded">Our History & Legacy</div>
              <h2 className="text-3xl font-extrabold text-[#0B1E36] tracking-tight">Our School Story</h2>
              <p className="text-slate-600 leading-relaxed">
                Founded with a deep spiritual and structural vision in Dar es Salaam, Nuru Njema Schools was established to provide an exceptional educational refuge for nursery, primary, and secondary students. 
              </p>
              <p className="text-slate-600 leading-relaxed">
                Nuru Njema (meaning "The Right Light") represents our foundational promise: to raise morally upright, scientifically skilled, and tech-proficient citizens. From standard primary instructions to high-level secondary physical laboratories, we foster critical thinkers prepared to excel in the NECTA Tanzanian national curriculum.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-white rounded-lg border border-slate-100 shadow-sm flex items-start space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-seablue-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Vision</h4>
                    <p className="text-xs text-slate-500 mt-1">To be the premier school of excellence, shaping ethical leaders of global competence.</p>
                  </div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-slate-100 shadow-sm flex items-start space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-seablue-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Mission</h4>
                    <p className="text-xs text-slate-500 mt-1">Nurturing spiritual, intellectual, physical, and leadership capabilities through dedicated instruction.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src={galleryImg2} 
                  alt="Students planting tree" 
                  className="rounded-xl w-full object-cover aspect-[3/4] shadow"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src={galleryImg5} 
                  alt="Playground" 
                  className="rounded-xl w-full object-cover aspect-video shadow"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img 
                  src={galleryImg4} 
                  alt="Nursery swing" 
                  className="rounded-xl w-full object-cover aspect-video shadow"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src={galleryImg7} 
                  alt="Nursery slide" 
                  className="rounded-xl w-full object-cover aspect-[3/4] shadow"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS DISPLAY */}
      <section id="programs" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="bg-seablue-500/10 text-seablue-600 font-bold text-xs uppercase px-3 py-1 rounded">Curriculum Paths</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1E36]">Nuru Njema Academic Programs</h2>
            <p className="text-slate-500">Each division incorporates standard national subjects enriched with digital literacy and environmental workshops.</p>
          </div>

          {/* Tab buttons */}
          <div className="flex justify-center space-x-2 md:space-x-4 mb-12">
            {(['all', 'nursery', 'primary', 'secondary'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition cursor-pointer ${
                  activeTab === tab 
                    ? 'bg-[#0B1E36] text-white shadow-md' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab === 'all' ? 'All Programs' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Nursery */}
            {(activeTab === 'all' || activeTab === 'nursery') && (
              <div className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                <div className="p-8 space-y-6">
                  <div className="h-12 w-12 rounded-xl bg-pink-100 flex items-center justify-center text-pink-600 font-bold text-lg">N</div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#0B1E36]">Nursery School</h3>
                    <p className="text-sm text-slate-500 mt-1">Baby Class | Middle Class | Pre-Unit</p>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    A joyful, multi-sensory environment. We introduce communication skills, basic numeracy, writing, freehand drawing, and coordination playground activities.
                  </p>
                  <div>
                    <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider mb-2">Core Subjects</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Reading', 'Writing', 'Numbers', 'Drawing'].map(s => (
                        <span key={s} className="bg-pink-50 text-pink-700 text-xs px-2.5 py-1 rounded-full font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-slate-100 border-t border-slate-200/50 flex justify-between items-center">
                  <span className="text-xs text-slate-500">Ages: 3 - 5 Years</span>
                  <span className="text-xs font-bold text-pink-700">English Medium</span>
                </div>
              </div>
            )}

            {/* Primary */}
            {(activeTab === 'all' || activeTab === 'primary') && (
              <div className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                <div className="p-8 space-y-6">
                  <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">P</div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#0B1E36]">Primary School</h3>
                    <p className="text-sm text-slate-500 mt-1">Standard I to Standard VII</p>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    A rigorous primary foundation preparing pupils for the national PSLE (Primary School Leaving Examination). Emphasizes core logical mathematics and sciences.
                  </p>
                  <div>
                    <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider mb-2">Core Subjects</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Mathematics', 'English', 'Kiswahili', 'Science', 'Social Studies', 'Civics'].map(s => (
                        <span key={s} className="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-full font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-slate-100 border-t border-slate-200/50 flex justify-between items-center">
                  <span className="text-xs text-slate-500">Standard I - VII</span>
                  <span className="text-xs font-bold text-blue-700">Day & Boarding Available</span>
                </div>
              </div>
            )}

            {/* Secondary */}
            {(activeTab === 'all' || activeTab === 'secondary') && (
              <div className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                <div className="p-8 space-y-6">
                  <div className="h-12 w-12 rounded-xl bg-seablue-100 flex items-center justify-center text-seablue-600 font-bold text-lg">S</div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#0B1E36]">Secondary School</h3>
                    <p className="text-sm text-slate-500 mt-1">Form I to Form IV</p>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Preparing students for National CSEE (Certificate of Secondary Education Examinations). Intensive laboratory blocks for Chemistry, Physics, Biology, and ICT courses.
                  </p>
                  <div>
                    <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider mb-2">Sample Subjects</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Physics', 'Chemistry', 'Biology', 'ICT', 'Commerce', 'Mathematics'].map(s => (
                        <span key={s} className="bg-seablue-50 text-seablue-700 text-xs px-2.5 py-1 rounded-full font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-slate-100 border-t border-slate-200/50 flex justify-between items-center">
                  <span className="text-xs text-slate-500">Form I - IV (O-Level)</span>
                  <span className="text-xs font-bold text-seablue-700">100% NECTA Pass Rate</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ADMISSIONS & APPLICATION FORM */}
      <section id="admissions" className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <span className="bg-seablue-500 text-white font-extrabold text-xs uppercase px-3 py-1 rounded">Application Process</span>
            <h2 className="text-3xl font-extrabold text-[#0B1E36]">Enroll Your Child Today</h2>
            <p className="text-slate-600">
              Applying to Nuru Njema Schools is fast and secure. Complete our online admission form, upload required files, and our academic registrars will contact you within 2 business days.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 bg-white p-4 rounded-xl shadow-sm border border-slate-200/50">
                <span className="h-6 w-6 rounded-full bg-[#0B1E36] text-seablue-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">1</span>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Fill Application</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Provide student details, parent details, and select class level.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 bg-white p-4 rounded-xl shadow-sm border border-slate-200/50">
                <span className="h-6 w-6 rounded-full bg-[#0B1E36] text-seablue-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">2</span>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Upload Documents</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Simulate upload of the student's birth certificate and passport photo.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 bg-white p-4 rounded-xl shadow-sm border border-slate-200/50">
                <span className="h-6 w-6 rounded-full bg-[#0B1E36] text-seablue-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">3</span>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Get Registered</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Approved applications generate notifications inside the Admin Portal instantly.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
            {formSubmitted ? (
              <div className="text-center py-12 space-y-6">
                <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-slate-900">Application Submitted!</h3>
                  <p className="text-slate-500 text-sm max-w-md mx-auto">
                    The registration request was successfully filed. The school admissions desk has been notified. You can login to portal to see pending applications.
                  </p>
                </div>
                <button 
                  onClick={() => setFormSubmitted(false)}
                  className="bg-[#0B1E36] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#122c4d]"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-6">
                <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">Online Application Form</h3>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Student Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="e.g. Clara Charles Mallya" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#0B1E36]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Parent/Guardian Name</label>
                    <input 
                      type="text" 
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="e.g. Charles Mallya" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#0B1E36]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Primary Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +255 712 345 678" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#0B1E36]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="parent@example.com" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#0B1E36]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Gender</label>
                    <select 
                      value={gender}
                      onChange={(e) => setGender(e.target.value as 'Male' | 'Female')}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#0B1E36]"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Date of Birth</label>
                    <input 
                      type="date" 
                      required
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#0B1E36]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Class Applying</label>
                    <select 
                      value={classApplying}
                      onChange={(e) => setClassApplying(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#0B1E36]"
                    >
                      <option value="Baby Class">Baby Class (Nursery)</option>
                      <option value="Middle Class">Middle Class (Nursery)</option>
                      <option value="Pre Unit">Pre Unit (Nursery)</option>
                      <option value="Standard I">Standard I (Primary)</option>
                      <option value="Standard V">Standard V (Primary)</option>
                      <option value="Standard VI">Standard VI (Primary)</option>
                      <option value="Form I">Form I (Secondary)</option>
                      <option value="Form III">Form III (Secondary)</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Previous School</label>
                    <input 
                      type="text" 
                      value={previousSchool}
                      onChange={(e) => setPreviousSchool(e.target.value)}
                      placeholder="e.g. Upendo English Medium" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#0B1E36]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Physical Home Address</label>
                    <input 
                      type="text" 
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. Kijitonyama, Dar es Salaam" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#0B1E36]"
                    />
                  </div>
                </div>

                {/* Upload Section Simulation */}
                <div className="grid sm:grid-cols-2 gap-6 border-t border-slate-100 pt-6">
                  <div className="bg-slate-50 p-4 rounded-lg border-2 border-dashed border-slate-200 text-center relative">
                    <input 
                      type="checkbox" 
                      checked={birthCertUploaded}
                      onChange={(e) => setBirthCertUploaded(e.target.checked)}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <Upload className="h-6 w-6 text-slate-400 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-slate-700">Upload Birth Certificate</p>
                    <p className="text-[10px] text-slate-400 mt-1">PDF or image formats up to 5MB</p>
                    {birthCertUploaded && <p className="text-xs text-green-600 font-bold mt-2">✓ Attached successfully</p>}
                  </div>

                  <div className="bg-slate-50 p-4 rounded-lg border-2 border-dashed border-slate-200 text-center relative">
                    <input 
                      type="checkbox" 
                      checked={photoUploaded}
                      onChange={(e) => setPhotoUploaded(e.target.checked)}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <Camera className="h-6 w-6 text-slate-400 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-slate-700">Upload Passport Photo</p>
                    <p className="text-[10px] text-slate-400 mt-1">JPEG/PNG formatted up to 2MB</p>
                    {photoUploaded && <p className="text-xs text-green-600 font-bold mt-2">✓ Attached successfully</p>}
                  </div>
                </div>

                <button 
                  type="submit" 
                  id="submit_application_form_btn"
                  className="w-full bg-[#0B1E36] text-white font-bold p-4 rounded-lg shadow-lg hover:bg-[#163359] transition cursor-pointer"
                >
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="bg-seablue-500/10 text-seablue-600 font-bold text-xs uppercase px-3 py-1 rounded">Visual Tour</span>
            <h2 className="text-3xl font-extrabold text-[#0B1E36]">Captured School life</h2>
            <p className="text-slate-500">Real scenes from the Nuru Njema organic farming patches, physical lessons, and swings.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <div key={index} className="group relative rounded-xl overflow-hidden shadow-md bg-slate-100 hover:shadow-xl transition-all duration-300">
                <img 
                  src={item.src} 
                  alt={item.caption} 
                  className="w-full h-64 object-cover group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all p-5 flex flex-col justify-end">
                  <span className="text-xs text-seablue-300 font-bold uppercase tracking-wider">{item.category}</span>
                  <p className="text-sm text-white font-semibold mt-1">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#0B1E36] font-bold text-xs uppercase tracking-widest bg-slate-200/50 px-2.5 py-1 rounded">Feedback</span>
            <h2 className="text-3xl font-bold text-[#0B1E36] mt-3">What Our Parents Say</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 relative">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-sm text-slate-600 italic">
                "Our son Kelvin Mwangi was admitted to boarding house Form III and we couldn't be happier. He loves environmental science gardening sessions, and his NECTA preparation has been outstanding!"
              </p>
              <div className="mt-6 flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-seablue-500 flex items-center justify-center font-bold text-white text-sm">RM</div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">Richard Mwangi</h4>
                  <p className="text-xs text-slate-400">Boarding Parent</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 relative">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-sm text-slate-600 italic">
                "The parent portal has made keeping track of Angel's nursery homework extremely straightforward. The teachers respond directly, and her drawing and numbers are progressing daily."
              </p>
              <div className="mt-6 flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-white text-sm">ES</div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">Emmanuel Shayo</h4>
                  <p className="text-xs text-slate-400">Nursery Parent</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 relative">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-sm text-slate-600 italic">
                "We enjoy the safe school bus pick-up route. The driver Rashid Bakari is extremely professional, and my child never misses standard lessons. Outstanding school management."
              </p>
              <div className="mt-6 flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center font-bold text-white text-sm">JS</div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">Juma Salum</h4>
                  <p className="text-xs text-slate-400">Primary Parent</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-3">
            <HelpCircle className="h-8 w-8 text-seablue-500 mx-auto" />
            <h2 className="text-3xl font-extrabold text-[#0B1E36]">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h4 className="font-bold text-[#0B1E36] text-base">{faq.q}</h4>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT & MAP */}
      <section id="contact" className="py-20 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="bg-seablue-500 text-white font-bold text-xs uppercase px-3 py-1 rounded">Get in Touch</span>
              <h2 className="text-3xl font-extrabold text-[#0B1E36]">Contact Our Campus</h2>
              <p className="text-slate-500">Have questions about school fees, transport, or facilities? Speak directly with our administrators.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200/50">
                <div className="h-10 w-10 rounded-lg bg-[#0B1E36]/10 text-[#0B1E36] flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase text-slate-400 font-bold">Phone Number</h4>
                  <p className="text-sm text-slate-800 font-semibold">+255 712 111 222 (Office)</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200/50">
                <div className="h-10 w-10 rounded-lg bg-[#0B1E36]/10 text-[#0B1E36] flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase text-slate-400 font-bold">Email Address</h4>
                  <p className="text-sm text-slate-800 font-semibold">admissions@nurunjema.sc.tz</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200/50">
                <div className="h-10 w-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center shrink-0">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase text-green-600 font-bold">WhatsApp Hotline</h4>
                  <a href="https://wa.me/255712111222" target="_blank" rel="noreferrer" className="text-sm text-green-700 font-bold hover:underline">
                    Chat with Registrar on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200/50">
                <div className="h-10 w-10 rounded-lg bg-[#0B1E36]/10 text-[#0B1E36] flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase text-slate-400 font-bold">Address</h4>
                  <p className="text-sm text-slate-800 font-semibold">Mbezi Beach Area, Off Bagamoyo Road, Dar es Salaam</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-bold text-slate-900 text-lg">Our Campus Location</h3>
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-lg h-[350px] relative">
              {/* Simulated Google Map */}
              <div className="absolute inset-0 bg-slate-200 flex flex-col items-center justify-center p-6 text-center">
                <MapPin className="h-12 w-12 text-red-500 animate-bounce mb-3" />
                <h4 className="font-bold text-[#0B1E36]">Nuru Njema Schools Main Campus</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-sm">Off Bagamoyo Road, Dar es Salaam, Tanzania</p>
                <div className="mt-4 p-3 bg-white/80 rounded-lg backdrop-blur text-[10px] text-slate-600">
                  Simulated Google Maps View - Day & Boarding Facilities
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0B1E36] text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="space-y-4">
            <div className="flex items-center justify-center md:justify-start space-x-3">
              <img src={crestLogo} alt="Crest Logo" className="h-10 w-auto" referrerPolicy="no-referrer" />
              <span className="font-bold text-white">Nuru Njema Schools</span>
            </div>
            <p className="text-xs leading-relaxed max-w-xs mx-auto md:mx-0">
              A modern, holistic school system preparing students for competitive technological and academic leadership globally.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-4">Level Links</h4>
            <ul className="text-xs space-y-2">
              <li>Nursery School (Baby, Middle, Pre-Unit)</li>
              <li>Primary School (Standard I - VII)</li>
              <li>Secondary School (O-Level Form I - IV)</li>
              <li>Boarding & Day Scholars Care</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-4">Portals Access</h4>
            <button 
              onClick={onNavigateToPortal}
              className="bg-seablue-500 text-white font-bold text-xs px-4 py-2 rounded hover:bg-seablue-400 transition"
            >
              School Administration Portal
            </button>
            <p className="text-[10px] text-slate-500 mt-3">All rights reserved © 2026 Nuru Njema Schools.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
