import React, { useState, useEffect } from "react";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  BookOpen,
  Users,
  CreditCard,
  BarChart3,
  Play,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Star,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
} from "lucide-react";

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeStep, setActiveStep] = useState(0);


  const features = [
    {
      num: 1,
      title: "Flexible Learning",
      desc: "Attend classes from anywhere at any time — fully online.",
      bullets: ["Self-paced lessons", "Downloadable materials", "Live Q&A"],
      img: "https://images.pexels.com/photos/7120874/pexels-photo-7120874.jpeg?auto=format&fit=crop&w=800&q=80",
    },
    {
      num: 2,
      title: "Easy Course Management",
      desc: "Upload materials and track student performance easily.",
      bullets: ["Course builder", "Grade tracking", "Insights"],
      img: "https://images.pexels.com/photos/106344/pexels-photo-106344.jpeg?auto=format&fit=crop&w=800&q=80",
    },
    {
      num: 3,
      title: "Secure Payments",
      desc: "M-Pesa and card payments integrated securely.",
      bullets: ["Instant enrollment", "Encrypted payments", "Receipts"],
      img: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const [current, setCurrent] = React.useState(0);

  const next = () => {
    if (current < features.length - 2) setCurrent(current + 1);
  };

  const prev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  const reviewsData = [
  {
    name: "Alice Mwangi",
    role: "Student",
    review:
      "My Classes made it so easy to follow evening CPA lessons. I can track my progress and get receipts instantly!",
    avatar: "https://i.pravatar.cc/100?img=32",
  },
  {
    name: "John Ochieng",
    role: "Teacher",
    review:
      "Managing students and courses has never been this simple. I can focus on teaching while the platform handles payments and enrollment.",
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Mary Achieng",
    role: "Student",
    review:
      "I love that everything is online. From assignments to communication links, it’s all in one place. Highly recommend!",
    avatar: "https://i.pravatar.cc/100?img=45",
  },
  {
    name: "Peter Kamau",
    role: "Teacher",
    review:
      "Evening classes are now easy to run online. The dashboards and student management tools save me hours each week.",
    avatar: "https://i.pravatar.cc/100?img=65",
  },
];

  const [index, setIndex] = useState(0);

  const prevRev = () => {
    setIndex((prev) => Math.max(prev - 1, 0));
  };

  const nextRev = () => {
    setIndex((prev) => Math.min(prev + 1, reviewsData.length - 3));
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mock LMS Screen Components
  const TeacherDashboardMock = () => (
    <div
      style={{ fontFamily: "'DM Sans', sans-serif" }}
      className="bg-gray-50 rounded-xl overflow-hidden shadow-2xl w-full"
    >
      {/* Header */}
      <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <span className="text-white text-xs font-medium">
          My Classes — Teacher Dashboard
        </span>
        <div />
      </div>

      <div className="flex" style={{ minHeight: 280 }}>
        {/* Sidebar Icons */}
        <div className="bg-gray-900 w-12 flex flex-col items-center py-4 gap-4">
          {[BookOpen, Users, BarChart3, CreditCard].map((Icon, i) => (
            <div
              key={i}
              className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer ${
                i === 0 ? "bg-gray-700" : "hover:bg-gray-700"
              }`}
            >
              <Icon className="w-4 h-4 text-gray-200" />
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 space-y-3">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              ["124", "Students", "#374151"],
              ["8", "Courses", "#6B7280"],
              ["94%", "Avg Score", "#9CA3AF"],
            ].map(([val, label, color], i) => (
              <div
                key={i}
                className="bg-white rounded-lg p-3 shadow-sm border border-gray-200"
              >
                <div className="text-2xl font-bold" style={{ color }}>
                  {val}
                </div>
                <div className="text-gray-500 text-xs">{label}</div>
              </div>
            ))}
          </div>

          {/* Courses */}
          <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200">
            <div className="text-sm font-semibold text-gray-800 mb-2">
              My Courses
            </div>
            {[
              ["Advanced Mathematics", 78, "#4B5563"],
              ["Physics 101", 55, "#6B7280"],
              ["English Literature", 92, "#9CA3AF"],
            ].map(([name, progress, color], i) => (
              <div key={i} className="mb-2 last:mb-0">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>{name}</span>
                  <span style={{ color }}>{progress}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${progress}%`, background: color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const StudentLessonMock = () => (
    <div
      style={{ fontFamily: "'DM Sans', sans-serif" }}
      className="bg-gray-50 rounded-xl overflow-hidden shadow-2xl w-full"
    >
      {/* Header */}
      <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <span className="text-white text-xs font-medium">
          My Classes — Lesson View
        </span>
        <div />
      </div>

      <div className="flex" style={{ minHeight: 280 }}>
        {/* Video / Lesson Preview */}
        <div
          className="flex-1 bg-gray-900 flex items-center justify-center relative"
          style={{ maxWidth: "60%" }}
        >
          <div className="absolute inset-0 bg-gray-800/60" />
          <div className="relative z-10 text-center">
            <div className="w-14 h-14 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-2 cursor-pointer hover:bg-gray-600 transition">
              <Play className="w-7 h-7 text-white ml-1" />
            </div>
            <div className="text-white text-xs">Chapter 3: Integration</div>
            <div className="text-white/60 text-xs">24:35</div>
          </div>
          <div className="absolute bottom-3 left-3 right-3">
            <div className="h-1 bg-gray-700/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-gray-500 rounded-full"
                style={{ width: "38%" }}
              />
            </div>
          </div>
        </div>

        {/* Course Content */}
        <div className="bg-white p-3 space-y-2" style={{ width: "40%" }}>
          <div className="text-xs font-semibold text-gray-800">
            Course Content
          </div>
          {[
            ["Intro to Calculus", true],
            ["Derivatives", true],
            ["Integration", false],
            ["Applications", false],
          ].map(([lesson, done], i) => (
            <div
              key={i}
              className={`flex items-center gap-2 p-2 rounded-lg text-xs cursor-pointer ${
                i === 2
                  ? "bg-gray-100 border border-gray-200"
                  : "hover:bg-gray-50"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
                  done
                    ? "bg-green-500"
                    : i === 2
                      ? "bg-gray-500"
                      : "bg-gray-200"
                }`}
              >
                {done ? (
                  <CheckCircle className="w-3 h-3 text-white" />
                ) : (
                  <span className="text-white text-xs">{i + 1}</span>
                )}
              </div>
              <span
                className={
                  done ? "line-through text-gray-400" : "text-gray-700"
                }
              >
                {lesson}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
  const steps = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Create Your Course",
      desc: "Teachers build structured courses with video, quizzes and assignments.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Students Enroll",
      desc: "Students browse courses and enroll instantly.",
    },
    {
      icon: <Play className="w-6 h-6" />,
      title: "Learn Anywhere",
      desc: "Access lessons from desktop or mobile.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Track Progress",
      desc: "Real-time dashboards and performance analytics.",
    },
  ];

  return (
    <div className="bg-slate-50 text-slate-900  scroll-smooth">
      {/* NAVBAR */}
      <nav
        className={`fixed w-full z-50 transition ${
          scrolled
            ? "bg-white/90 backdrop-blur border-b border-slate-200"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9  flex items-center justify-center">
              <img src="favicon-32x32(1).png" />
            </div>
            <span className="font-bold text-lg">My Classes</span>
          </div>

          <div className="hidden md:flex gap-8 text-sm text-slate-600">
            <a href="#hero" className="hover:text-indigo-600">
              Home
            </a>
            <a href="#features" className="hover:text-indigo-600">
              Features
            </a>
            <a href="#steps" className="hover:text-indigo-600">
              How It Works
            </a>
          </div>

          <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-all duration-200 shadow-sm">
            Get Started
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        id="hero"
        className="bg-slate-50"
        style={{
          paddingTop: 100,
          paddingBottom: 80,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div className="flex flex-wrap items-center gap-16">
            {/* Left: Copy */}
            <div style={{ flex: "1 1 400px", minWidth: 0 }}>
              <h1
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "clamp(2.4rem,5vw,3rem)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  marginBottom: 20,
                  color: "#0F172A",
                }}
              >
                Learn Anywhere,
                <br />
                <span>Anytime, On Any Device</span>
              </h1>
              <p
                style={{
                  fontSize: 17,
                  color: "#334155",
                  lineHeight: 1.7,
                  maxWidth: 480,
                  marginBottom: 32,
                }}
              >
                Evening classes for students who can't attend physical lessons.
                Teachers create courses, upload materials, and track student
                progress — all in one place.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-all duration-200 shadow-sm">
                  Get Started for Free
                </button>

                <button className="bg-white text-gray-800 border border-gray-300 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 flex items-center gap-2 transition">
                  <Play size={16} /> Watch Demo
                </button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400" />
                  ))}
                </div>
                <span className="text-gray-800 font-semibold">4.9/5</span> from
                2,400+ students
                <div className="h-4 w-px bg-gray-300" />
                <span>
                  <strong className="text-green-600">✓</strong> No credit card
                  required
                </span>
                <div className="h-4 w-px bg-gray-300" />
                <span>Rated on Trustpilot</span>
              </div>
            </div>

            {/* Right: LMS Screenshots Mockup */}
            <div
              style={{ flex: "1 1 500px", minWidth: 0, position: "relative" }}
            >
              {/* Teacher Dashboard Mock */}
              <div className="animate-float">
                <TeacherDashboardMock />
              </div>

              {/* Floating Stat Card */}
              <div
                style={{
                  position: "absolute",
                  top: -16,
                  right: -16,
                  zIndex: 3,
                  background: "white",
                  borderRadius: 16,
                  padding: "12px 16px",
                  boxShadow: "0 16px 32px rgba(0,0,0,0.08)",
                  animation: "float 4.5s ease-in-out infinite 1s",
                }}
              >
                <div className="text-[11px] text-gray-500 mb-1">
                  🔥 Active Learners
                </div>
                <div className="font-bold text-lg text-indigo-600">1,240+</div>
                <div className="text-[11px] text-green-600 font-semibold">
                  ↑ 23% this week
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        style={{ padding: "80px 24px", background: "#F9FAFB" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(1.8rem,4vw,2.5rem)",
                fontWeight: 800,
                color: "#0F172A",
              }}
            >
              Powerful Features for Modern Learning
            </h2>
          </div>

          <div style={{ position: "relative" }}>
            {/* SLIDER CONTAINER */}
            <div
              style={{
                overflow: "hidden",
                maxWidth: 1000,
                margin: "0 auto",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 24,
                  transition: "transform 0.5s ease",
                  transform: `translateX(-${current * 50}%)`,
                }}
              >
                {features.map((feature) => (
                  <div
                    key={feature.num}
                    style={{
                      flex: "0 0 48%",
                      background: "white",
                      borderRadius: 20,
                      overflow: "hidden",
                      boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                      border: "1px solid #E2E8F0",
                    }}
                  >
                    {/* Image */}
                    <div style={{ height: 200, overflow: "hidden" }}>
                      <img
                        src={feature.img}
                        alt={feature.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div style={{ padding: 24 }}>
                      <h3
                        style={{
                          fontFamily: "'Syne', sans-serif",
                          fontWeight: 800,
                          fontSize: 18,
                          marginBottom: 10,
                        }}
                      >
                        {feature.title}
                      </h3>

                      <p
                        style={{
                          fontSize: 14,
                          color: "#64748B",
                          marginBottom: 16,
                        }}
                      >
                        {feature.desc}
                      </p>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 8,
                        }}
                      >
                        {feature.bullets.map((b, i) => (
                          <div
                            key={i}
                            style={{
                              display: "flex",
                              gap: 8,
                              alignItems: "center",
                            }}
                          >
                            <CheckCircle
                              size={14}
                              className="text-indigo-600"
                            />
                            <span style={{ fontSize: 13 }}>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ARROWS */}
            <button
              onClick={prev}
              disabled={current === 0}
              style={{
                position: "absolute",
                top: "50%",
                left: 0,
                transform: "translateY(-50%)",
                background: "white",
                borderRadius: "50%",
                width: 40,
                height: 40,
                border: "1px solid #E2E8F0",
                cursor: "pointer",
                opacity: current === 0 ? 0.4 : 1,
              }}
            >
              <span className="flex justify-center align-middle ">
                <ArrowLeft />
              </span>
            </button>

            <button
              onClick={next}
              disabled={current >= features.length - 2}
              style={{
                position: "absolute",
                top: "50%",
                right: 0,
                transform: "translateY(-50%)",
                background: "white",
                borderRadius: "50%",
                width: 40,
                height: 40,
                border: "1px solid #E2E8F0",
                cursor: "pointer",
                opacity: current >= features.length - 2 ? 0.4 : 1,
              }}
            >
              <span className="flex justify-center align-middle ">
                <ArrowRight />
              </span>
            </button>

            {/* DOT INDICATORS */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginTop: 24,
                gap: 8,
              }}
            >
              {Array.from({ length: features.length - 1 }).map((_, i) => (
                <div
                  key={i}
                  onClick={() => setCurrent(i)}
                  style={{
                    width: current === i ? 24 : 8,
                    height: 8,
                    borderRadius: 100,
                    background: current === i ? "#4F46E5" : "#CBD5E1",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reveiws */}
     <section id="reviews" className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(1.8rem,4vw,2.5rem)",
              fontWeight: 800,
              color: "#0F172A",
            }}
          >
            Trusted by Students & Teachers
          </h2>
          <p style={{ color: "#64748B", marginTop: 12, fontSize: 16 }}>
            Here’s what our users have to say about My Classes.
          </p>
        </div>

        {/* Desktop Reviews */}
        <div className="hidden md:flex items-center gap-4 relative">
          <button
            onClick={prevRev}
            disabled={index === 0}
            className="absolute left-0 z-10 p-2 bg-white rounded-full shadow hover:bg-gray-100 disabled:opacity-30"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>

          <div className="flex gap-6 w-full overflow-hidden">
            {reviewsData.slice(index, index + 3).map((r, i) => (
              <div
                key={i}
                className="flex-1 bg-white rounded-2xl p-6 shadow-md border border-gray-200"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={r.avatar}
                    alt={r.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-gray-800 font-semibold text-sm">
                      {r.name}
                    </div>
                    <div className="text-gray-500 text-xs">{r.role}</div>
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{r.review}</p>
              </div>
            ))}
          </div>

          <button
            onClick={nextRev}
            disabled={index >= reviewsData.length - 3}
            className="absolute right-0 z-10 p-2 bg-white rounded-full shadow hover:bg-gray-100 disabled:opacity-30"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* Mobile Reviews */}
        <div className="md:hidden flex flex-col gap-6">
          {reviewsData.map((r, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-200"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={r.avatar}
                  alt={r.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="text-gray-800 font-semibold text-sm">{r.name}</div>
                  <div className="text-gray-500 text-xs">{r.role}</div>
                </div>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{r.review}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

      {/* HOW IT WORKS */}
      <section
        id="steps"
        style={{ padding: "80px 24px", background: "#F9FAFB" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {/* Section Header */}
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(1.8rem,4vw,2.8rem)",
                fontWeight: 800,
                color: "#0F172A",
              }}
            >
              How It <span className="gradient-text">Works</span>
            </h2>
            <p style={{ color: "#64748B", marginTop: 12, fontSize: 16 }}>
              Four simple steps from sign-up to success
            </p>
          </div>

          <div
            style={{
              display: "flex",
              gap: 40,
              flexWrap: "wrap",
              alignItems: "flex-start",
            }}
          >
            {/* Step Tabs */}
            <div
              style={{
                flex: "1 1 300px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              {steps.map((step, i) => (
                <div
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className={`step-tab ${activeStep === i ? "active" : ""}`}
                  style={{
                    borderRadius: 14,
                    padding: "20px 24px",
                    border: `1.5px solid ${activeStep === i ? "rgba(79,70,229,0.2)" : "#F1F5F9"}`,
                    background:
                      activeStep === i ? "rgba(79,70,229,0.04)" : "white",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 16 }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background:
                          activeStep === i ? `${step.color}20` : "#F8FAFC",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        transition: "all 0.3s ease",
                      }}
                    >
                      <span
                        style={{
                          color: activeStep === i ? step.color : "#94A3B8",
                        }}
                      >
                        {step.icon}
                      </span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          color: activeStep === i ? step.color : "#94A3B8",
                          marginBottom: 2,
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        Step {i + 1} · {step.subtitle}
                      </div>
                      <div
                        style={{
                          fontFamily: "'Syne', sans-serif",
                          fontSize: 16,
                          fontWeight: 700,
                          color: "#0F172A",
                        }}
                      >
                        {step.title}
                      </div>
                    </div>
                    <ChevronRight
                      style={{
                        width: 16,
                        height: 16,
                        color: activeStep === i ? step.color : "#CBD5E1",
                        transition: "all 0.3s ease",
                      }}
                    />
                  </div>

                  {activeStep === i && (
                    <div
                      style={{
                        marginTop: 14,
                        paddingLeft: 64,
                        fontSize: 14,
                        color: "#64748B",
                        lineHeight: 1.7,
                        animation: "fadeInUp 0.3s ease",
                      }}
                    >
                      {step.desc}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Preview Panel */}
            <div style={{ flex: "1 1 420px" }}>
              <div
                style={{
                  background: "white",
                  borderRadius: 20,
                  padding: 8,
                  boxShadow: "0 20px 60px rgba(79,70,229,0.12)",
                  border: "1.5px solid rgba(79,70,229,0.1)",
                }}
              >
                {/* Step Visual Header */}
                <div
                  style={{
                    background: `linear-gradient(135deg, ${steps[activeStep].color}15, ${steps[activeStep].color}08)`,
                    borderRadius: 14,
                    padding: "24px",
                    marginBottom: 8,
                    borderBottom: `1px solid ${steps[activeStep].color}20`,
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 14 }}
                  >
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 16,
                        background: steps[activeStep].color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span style={{ color: "white" }}>
                        {steps[activeStep].icon}
                      </span>
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: "'Syne', sans-serif",
                          fontSize: 20,
                          fontWeight: 800,
                          color: "#0F172A",
                        }}
                      >
                        {steps[activeStep].title}
                      </div>
                      <div style={{ color: "#64748B", fontSize: 13 }}>
                        Step {activeStep + 1} of {steps.length}
                      </div>
                    </div>

                    <div
                      style={{ marginLeft: "auto", display: "flex", gap: 6 }}
                    >
                      {steps.map((_, i) => (
                        <div
                          key={i}
                          onClick={() => setActiveStep(i)}
                          style={{
                            width: i === activeStep ? 24 : 8,
                            height: 8,
                            borderRadius: 100,
                            background:
                              i === activeStep
                                ? steps[activeStep].color
                                : "#E2E8F0",
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* LMS Screen Preview */}
                <div style={{ padding: 8 }}>
                  {activeStep === 0 || activeStep === 1 ? (
                    <TeacherDashboardMock />
                  ) : (
                    <StudentLessonMock />
                  )}
                </div>

                {/* Step CTA */}
                <div
                  style={{
                    padding: "16px 24px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: 14, color: "#64748B" }}>
                    {steps[activeStep].desc.substring(0, 60)}...
                  </span>
                  <button
                    onClick={() =>
                      setActiveStep((activeStep + 1) % steps.length)
                    }
                    style={{
                      background: `linear-gradient(135deg, ${steps[activeStep].color}, ${steps[activeStep].color}bb)`,
                      color: "white",
                      border: "none",
                      padding: "10px 20px",
                      borderRadius: 10,
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      marginLeft: 16,
                    }}
                  >
                    Next Step →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA SECTION */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
              Ready to Transform Your Learning Experience?
            </h2>

            <p className="mt-6 text-slate-600 text-lg max-w-2xl mx-auto">
              Join teachers and students already using My Classes to create,
              enroll, and learn smarter — anytime, anywhere.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-all duration-200 shadow-sm">
                Get Started for Free
              </button>
              <button className="border-2 border-gray-900 text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-900 hover:text-white transition-all duration-200">
                Contact Sales
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-10 flex justify-center gap-8 text-sm text-slate-500 flex-wrap">
              <div>No credit card required</div>
              <div>Cancel anytime</div>
              <div>Secure & reliable</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#0F172A",
          color: "#E2E8F0",
          padding: "64px 24px 32px",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 40,
              marginBottom: 48,
            }}
          >
            <div>
              <p
                style={{
                  color: "#64748B",
                  fontSize: 14,
                  lineHeight: 1.7,
                  maxWidth: 220,
                }}
              >
                Empowering students and teachers with a modern online learning
                experience.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: "#1E293B",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#94A3B8",
                      textDecoration: "none",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#4F46E5";
                      e.currentTarget.style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "#1E293B";
                      e.currentTarget.style.color = "#94A3B8";
                    }}
                  >
                    <Icon style={{ width: 16, height: 16 }} />
                  </a>
                ))}
              </div>
            </div>

            {[
              {
                title: "Platform",
                links: ["Android App", "Web Browser"],
              },
              {
                title: "Contact",
                links: ["Support Center", "Email Us", "Phone"],
              },
              {
                title: "Company",
                links: ["Privacy Policy"],
              },
            ].map(({ title, links }, i) => (
              <div key={i}>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    marginBottom: 16,
                    fontSize: 15,
                  }}
                >
                  {title}
                </div>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  {links.map((link, j) => (
                    <li key={j}>
                      <p
                        style={{
                          color: "#64748B",
                          textDecoration: "none",
                          fontSize: 14,
                          transition: "color 0.2s",
                        }}
                        onMouseEnter={(e) => (e.target.style.color = "#8B5CF6")}
                        onMouseLeave={(e) => (e.target.style.color = "#64748B")}
                      >
                        {link}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{
              borderTop: "1px solid #1E293B",
              paddingTop: 24,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div style={{ color: "#475569", fontSize: 13 }}>
              © 2025 My Classes. All rights reserved.
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              {["Terms", "Privacy", "Cookies"].map((t, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    color: "#475569",
                    fontSize: 13,
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#8B5CF6")}
                  onMouseLeave={(e) => (e.target.style.color = "#475569")}
                >
                  {t}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
