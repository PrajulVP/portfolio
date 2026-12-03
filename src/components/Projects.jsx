import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  Github,
  Box,
  Terminal,
  Images,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Layers,
  ShieldCheck,
  MapPin,
  Cpu,
  FileCode2,
  Play,
  Pause
} from 'lucide-react';

export default function Projects() {
  const [modalProject, setModalProject] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);
  const [activeArchTab, setActiveArchTab] = useState(0);

  const atomScreenshots = [
    {
      src: "/projects/atom-wellness/dashboard.png",
      short: "Dashboard",
      title: "Executive Dashboard",
      caption: "Company-wide overview tracking active distributors, retailers, field staff, revenue achieved, brand market share, and regional leaderboards."
    },
    {
      src: "/projects/atom-wellness/gps-tracking.png",
      short: "GPS Tracking",
      title: "Live GPS Route Matching",
      caption: "Real-time field staff monitoring using OSRM map matching (Smoothened vs. Raw GPS), punch-in logs, distance covered, and store visit timeline."
    },
    {
      src: "/projects/atom-wellness/ai-invoice-verification.png",
      short: "AI Invoice",
      title: "AI Invoice Verification",
      caption: "Automated OCR/AI validation comparing uploaded PDF invoices against order line items and blocking approval when mismatches are detected."
    },
    {
      src: "/projects/atom-wellness/molecule-analytics.png",
      short: "Molecules",
      title: "Molecule Demand Analytics",
      caption: "Aggregates AI-extracted prescription logs to surface top prescribed molecules and compare demand against sales fulfillment."
    },
    {
      src: "/projects/atom-wellness/order-lifecycle.png",
      short: "Orders",
      title: "Order Fulfillment Lifecycle",
      caption: "End-to-end retailer order tracking from placement and batch allocation through approval and confirmed delivery."
    },
    {
      src: "/projects/atom-wellness/swagger-api.png",
      short: "Swagger API",
      title: "OpenAPI / Swagger Docs",
      caption: "Interactive REST API documentation built with L5-Swagger covering auth, distributor, retailer, and field staff mobile endpoints."
    }
  ];

  const atomModules = [
    {
      label: "Overview",
      previewIdx: 0,
      summary: "6-role supply chain connecting Admins, Sales Managers, Field Staff, Distributors, Sub-Distributors, and Retailers.",
      bullets: [
        "Multi-unit stock management (boxes, strips, tablets) with distributor credit limits and loyalty wallets.",
        "End-to-end order lifecycle from placement and batch allocation through automated PDF invoicing."
      ]
    },
    {
      label: "GPS & OSRM",
      previewIdx: 1,
      summary: "Real-time field staff tracking with OSRM map-matching service to snap noisy GPS pings onto road networks.",
      bullets: [
        "Curvature-aware coordinate thinning and Smoothened vs. Raw route comparison on interactive maps.",
        "Timestamped punch-in/out logs, travel distance calculation, and store visit timelines."
      ]
    },
    {
      label: "AI & OCR",
      previewIdx: 2,
      summary: "External Python AI & OCR microservice integration for prescription parsing and invoice verification.",
      bullets: [
        "Extracts medicines and dosages from uploaded prescriptions and matches them against distributor inventory.",
        "Validates uploaded PDF invoices against order line items and blocks approval when items mismatch."
      ]
    },
    {
      label: "APIs & RBAC",
      previewIdx: 5,
      summary: "API-first backend with OpenAPI 3.0 documentation, dual auth guards, and granular role permissions.",
      bullets: [
        "Interactive REST API docs generated with L5-Swagger for distributor, retailer, and field staff clients.",
        "JWT/Sanctum authentication paired with Spatie role-based access control across all 6 roles."
      ]
    }
  ];

  const atomHighlights = [
    { label: "Access Control", value: "6-Role RBAC", icon: ShieldCheck },
    { label: "Geospatial", value: "OSRM Map Matching", icon: MapPin },
    { label: "Automation", value: "AI & OCR Validation", icon: Cpu },
    { label: "API Standard", value: "OpenAPI 3.0 / Swagger", icon: FileCode2 }
  ];

  const atomTags = ["Laravel 12", "PHP 8.2", "MySQL", "JavaScript", "REST APIs", "Swagger", "OSRM", "AI / OCR"];

  const edusoft = {
    title: "Edusoft Institutional ERP",
    subtitle: "Academic, Biometric & Examination Management System",
    arch: "Production institutional management portal built with CodeIgniter 3, MySQL, and JavaScript—integrating eSSL biometric hardware for automated attendance and end-to-end exam administration.",
    features: [
      "Integrated eSSL biometric device APIs for automated student and staff attendance logs.",
      "Engineered staff and student management workflows across departments and academic terms.",
      "Built exam lifecycle tracking, grade calculation, and automated marks-card generation.",
      "Delivered role-based analytics dashboards for institutional administrators."
    ],
    tags: ["CodeIgniter 3", "PHP", "MySQL", "JavaScript", "eSSL Biometric SDK"],
    github: "https://github.com/PrajulVP"
  };

  // Auto-advance carousel smoothly when enabled and not hovered or in modal
  useEffect(() => {
    if (!isAutoPlay || isCarouselHovered || modalProject) return;
    const timer = setInterval(() => {
      setCarouselIdx((prev) => (prev + 1) % atomScreenshots.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isAutoPlay, isCarouselHovered, modalProject, atomScreenshots.length]);

  const openGallery = (screenshots, title, index = 0) => {
    setModalProject({ screenshots, title });
    setActiveSlide(index);
  };

  const closeGallery = useCallback(() => {
    setModalProject(null);
  }, []);

  const nextModalSlide = useCallback(() => {
    if (!modalProject?.screenshots?.length) return;
    setActiveSlide((prev) => (prev + 1) % modalProject.screenshots.length);
  }, [modalProject]);

  const prevModalSlide = useCallback(() => {
    if (!modalProject?.screenshots?.length) return;
    setActiveSlide((prev) => (prev - 1 + modalProject.screenshots.length) % modalProject.screenshots.length);
  }, [modalProject]);

  useEffect(() => {
    if (!modalProject) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeGallery();
      if (e.key === 'ArrowRight') nextModalSlide();
      if (e.key === 'ArrowLeft') prevModalSlide();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalProject, closeGallery, nextModalSlide, prevModalSlide]);

  const activeShot = atomScreenshots[carouselIdx];

  return (
    <section id="projects" className="scroll-mt-24 space-y-8">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          <h3 className="text-xs uppercase tracking-widest font-bold font-mono" style={{ color: 'var(--text-muted)' }}>
            01 / Production Projects
          </h3>
        </div>
        <span className="text-[10px] font-mono px-2.5 py-1 rounded-full surface-muted" style={{ color: 'var(--text-muted)' }}>
          Client &amp; Enterprise Systems
        </span>
      </div>

      {/* Flagship Project: Atom Wellness */}
      <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-7 relative overflow-hidden">
        {/* Header Row */}
        <div className="flex flex-wrap justify-between items-start gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl surface-muted text-blue-600 dark:text-blue-400">
              <Layers size={20} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h4 className="text-2xl sm:text-3xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>
                  Atom Wellness
                </h4>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-600 dark:text-blue-300 font-semibold">
                  Flagship System
                </span>
              </div>
              <p className="text-xs sm:text-sm font-mono text-blue-600 dark:text-blue-400 mt-0.5">
                B2B Pharmaceutical Distribution &amp; Logistics Platform
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openGallery(atomScreenshots, 'Atom Wellness', carouselIdx)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-semibold transition-all cursor-pointer shadow-sm"
            >
              <Images size={14} />
              <span>Lightbox ({atomScreenshots.length})</span>
            </button>
            <a
              href="https://github.com/PrajulVP"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl surface-muted hover:border-blue-500/50 transition-colors cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}
              title="GitHub Profile"
            >
              <Github size={16} />
            </a>
          </div>
        </div>

        {/* Summary + 4 Architecture Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-6 p-4 rounded-2xl surface-muted flex items-start gap-3">
            <Terminal size={15} className="text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Designed and built a 6-role pharmaceutical supply chain platform connecting admins, sales managers, field staff, distributors, sub-distributors, and retailers—handling orders, live GPS tracking, stock, and automated billing.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {atomHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-3 rounded-2xl surface-muted flex flex-col justify-between gap-2">
                  <Icon size={15} className="text-blue-600 dark:text-blue-400" />
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider block" style={{ color: 'var(--text-muted)' }}>
                      {item.label}
                    </span>
                    <span className="text-xs font-bold block mt-0.5" style={{ color: 'var(--text-primary)' }}>
                      {item.value}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Wide Interactive Sliding Carousel */}
        <div
          className="rounded-2xl overflow-hidden border shadow-xl"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface-muted)' }}
          onMouseEnter={() => setIsCarouselHovered(true)}
          onMouseLeave={() => setIsCarouselHovered(false)}
        >
          {/* Browser Chrome Header */}
          <div
            className="px-4 py-2.5 border-b flex items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-blue-400/80" />
              </div>
              <span className="text-xs font-mono font-semibold truncate ml-2" style={{ color: 'var(--text-primary)' }}>
                {activeShot.title}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-300 flex-shrink-0">
                {carouselIdx + 1} / {atomScreenshots.length}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => setIsAutoPlay((p) => !p)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg surface-muted text-[10px] font-mono cursor-pointer hover:border-blue-500/50 transition-colors"
                style={{ color: 'var(--text-secondary)' }}
                title={isAutoPlay ? 'Pause slideshow' : 'Play slideshow'}
              >
                {isAutoPlay ? <Pause size={11} /> : <Play size={11} />}
                <span className="hidden sm:inline">{isAutoPlay ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => openGallery(atomScreenshots, 'Atom Wellness', carouselIdx)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-mono font-semibold cursor-pointer transition-colors"
              >
                <Maximize2 size={11} />
                <span className="hidden sm:inline">Expand</span>
              </button>
            </div>
          </div>

          {/* Sliding Viewport */}
          <div className="relative overflow-hidden bg-slate-950">
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${carouselIdx * 100}%)` }}
            >
              {atomScreenshots.map((shot, sIdx) => (
                <button
                  key={sIdx}
                  type="button"
                  onClick={() => openGallery(atomScreenshots, 'Atom Wellness', sIdx)}
                  className="w-full flex-shrink-0 aspect-[16/9] max-h-[450px] flex items-center justify-center bg-slate-950 cursor-pointer relative group/img"
                >
                  <img
                    src={shot.src}
                    alt={shot.title}
                    className="w-full h-full object-contain sm:object-cover object-top"
                  />
                </button>
              ))}
            </div>

            {/* Floating Carousel Arrows */}
            <button
              type="button"
              onClick={() => setCarouselIdx((prev) => (prev - 1 + atomScreenshots.length) % atomScreenshots.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/75 hover:bg-blue-600 border border-slate-700 text-white transition-all cursor-pointer shadow-lg backdrop-blur-sm"
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => setCarouselIdx((prev) => (prev + 1) % atomScreenshots.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/75 hover:bg-blue-600 border border-slate-700 text-white transition-all cursor-pointer shadow-lg backdrop-blur-sm"
              aria-label="Next slide"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Caption & Labeled Screen Selector Pills */}
          <div
            className="p-4 border-t space-y-3"
            style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
          >
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {activeShot.caption}
            </p>

            <div className="flex flex-wrap gap-2">
              {atomScreenshots.map((shot, idx) => {
                const isSelected = idx === carouselIdx;
                return (
                  <button
                    key={shot.short}
                    type="button"
                    onClick={() => setCarouselIdx(idx)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-[11px] font-semibold transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                        : 'surface-muted hover:border-blue-500/40'
                    }`}
                    style={!isSelected ? { color: 'var(--text-secondary)' } : undefined}
                  >
                    {idx + 1}. {shot.short}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Module Architecture Tabs */}
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl surface-muted w-fit">
            {atomModules.map((mod, mIdx) => (
              <button
                key={mod.label}
                type="button"
                onClick={() => {
                  setActiveArchTab(mIdx);
                  setCarouselIdx(mod.previewIdx);
                }}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer ${
                  activeArchTab === mIdx
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'hover:opacity-80'
                }`}
                style={activeArchTab !== mIdx ? { color: 'var(--text-secondary)' } : undefined}
              >
                {mod.label}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-2xl surface-muted space-y-2.5">
            <p className="text-xs sm:text-sm font-semibold leading-relaxed" style={{ color: 'var(--text-primary)' }}>
              {atomModules[activeArchTab].summary}
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {atomModules[activeArchTab].bullets.map((bullet, bIdx) => (
                <li key={bIdx} className="flex items-start gap-2 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tags Footer */}
        <div className="pt-4 border-t flex flex-wrap gap-1.5" style={{ borderColor: 'var(--border-subtle)' }}>
          {atomTags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-[10px] font-mono rounded-lg surface-muted font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Second Production Project: Edusoft Institutional ERP */}
      <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap justify-between items-start gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl surface-muted text-blue-600 dark:text-blue-400">
              <Box size={20} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h4 className="text-xl sm:text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>
                  {edusoft.title}
                </h4>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-600 dark:text-blue-300 font-semibold">
                  Enterprise System
                </span>
              </div>
              <p className="text-xs font-mono text-blue-600 dark:text-blue-400 mt-0.5">{edusoft.subtitle}</p>
            </div>
          </div>

          <a
            href={edusoft.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl surface-muted hover:border-blue-500/50 transition-colors cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
            title="GitHub Profile"
          >
            <Github size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 p-4 rounded-2xl surface-muted flex items-start gap-3">
            <Terminal size={14} className="text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {edusoft.arch}
            </p>
          </div>

          <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {edusoft.features.map((feat, fIdx) => (
              <li key={fIdx} className="flex items-start gap-2 text-xs leading-relaxed p-3.5 rounded-xl surface-muted" style={{ color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t flex flex-wrap gap-1.5" style={{ borderColor: 'var(--border-subtle)' }}>
          {edusoft.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-[10px] font-mono rounded-lg surface-muted font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal via Portal */}
      {modalProject &&
        modalProject.screenshots &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
            onClick={closeGallery}
            role="dialog"
            aria-modal="true"
            aria-label={`${modalProject.title} screenshots`}
          >
            <div
              className="w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] border"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-strong)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="px-5 py-3.5 border-b flex items-center justify-between gap-4"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
              >
                <div>
                  <h5 className="text-sm font-bold font-display" style={{ color: 'var(--text-primary)' }}>
                    {modalProject.title} — {modalProject.screenshots[activeSlide].title}
                  </h5>
                  <p className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    {activeSlide + 1} / {modalProject.screenshots.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeGallery}
                  className="p-1.5 rounded-lg surface-muted hover:border-blue-500/50 transition-colors cursor-pointer"
                  style={{ color: 'var(--text-primary)' }}
                  aria-label="Close gallery"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="relative flex-1 bg-slate-950 flex items-center justify-center min-h-[260px] overflow-hidden p-2">
                <img
                  src={modalProject.screenshots[activeSlide].src}
                  alt={modalProject.screenshots[activeSlide].title}
                  className="max-h-[58vh] w-auto object-contain rounded"
                />
                {modalProject.screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevModalSlide}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/80 border border-slate-700 text-white hover:bg-blue-600 hover:border-blue-500 transition-colors cursor-pointer"
                      aria-label="Previous screenshot"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={nextModalSlide}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/80 border border-slate-700 text-white hover:bg-blue-600 hover:border-blue-500 transition-colors cursor-pointer"
                      aria-label="Next screenshot"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>

              <div
                className="p-4 border-t space-y-3"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
              >
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {modalProject.screenshots[activeSlide].caption}
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {modalProject.screenshots.map((shot, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`flex-shrink-0 w-24 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                        idx === activeSlide
                          ? 'border-blue-500 ring-2 ring-blue-500/30 opacity-100'
                          : 'border-slate-500/30 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={shot.src}
                        alt={shot.title}
                        className="w-full aspect-video object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
