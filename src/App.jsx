import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Github,
  Linkedin,
  Instagram,
  Mail,
  ExternalLink,
  Code,
  Briefcase,
  User,
  Award,
  Download,
  Eye,
  FileText,
  Calendar,
  MapPin,
  Phone,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Star,
  CheckCircle,
  Sparkles,
  Globe,
  Database,
  Cpu,
  Layers,
  ArrowUpRight,
  Terminal,
  Server,
  Palette,
  Send,
  CheckCircle2,
  Languages,
  Sun,
  Moon,
  Shield,
  ZoomIn,
  Maximize2,
  Camera,
  GraduationCap,
} from "lucide-react";
import profilePhoto from "./assets/foto_profile.jpeg";
import profilePhotoNobg from "./assets/foto_profile_nobg.png";

import CleanAbout from "./components/CleanAbout";
import Skills from "./components/Skills";
import CurvedProjectsSlider from "./components/CurvedProjectsSlider";
import ConfettiSubmitButton from "./components/ConfettiSubmitButton";
import ExperienceCardDeck from "./components/ExperienceCardDeck";
import PetrolSatinBackground from "./components/PetrolSatinBackground";
import certBSN from "./assets/certificates/sertifikat BSN.jpg";
import certCisco from "./assets/certificates/Cisco CyberSecurity.jpg";
import certIBMData from "./assets/certificates/IBM Data Analysis With Python Sertifikat _ Cognitive Class.jpg";
import certIBMPython from "./assets/certificates/IBM Python 101 for Data Science Sertifikat _ Cognitive Class.jpg";
import certJuniorCyber from "./assets/certificates/Junior Cybersecurity.jpg";
import certBSSN from "./assets/certificates/Sertifikat BSSN suki.jpg";
import certIAIE from "./assets/certificates/Sertifikat IAIE .jpg";
import certCoursera from "./assets/certificates/Coursera.jpg";
import certAksademy from "./assets/certificates/AKSADEMY.jpg";

// Data Imports
import { professionalData } from "./data/profile";
import { educationData } from "./data/education";
import { experienceData } from "./data/experience";
import {
  projectsData,
  designProjectsData,
  desktopDesignProjects,
  mobileDesignProjects,
} from "./data/projects";
import { certificationsData } from "./data/certifications";
import { translations } from "./data/translations";

// Dicoding Belajar Dasar Pemrograman Web
import certDicodingWebP1 from "./assets/certificates/Dicoding Belajar Dasar Pemrograman Web_page_1.png";
import certDicodingWebP2 from "./assets/certificates/Dicoding Belajar Dasar Pemrograman Web_page_2.png";
import certDicodingWebP3 from "./assets/certificates/Dicoding Belajar Dasar Pemrograman Web_page_3.png";

// Dicoding Belajar Penerapan Data Science dengan Microsoft Fabric
import certDicodingDataP1 from "./assets/certificates/Dicoding Belajar Penerapan Data Science dengan Microsoft Fabric_page_1.png";
import certDicodingDataP2 from "./assets/certificates/Dicoding Belajar Penerapan Data Science dengan Microsoft Fabric_page_2.png";
import certDicodingDataP3 from "./assets/certificates/Dicoding Belajar Penerapan Data Science dengan Microsoft Fabric_page_3.png";

// Dicoding Membangun Aplikasi Gen AI dengan Microsoft Azure
import certDicodingGenAiP1 from "./assets/certificates/Dicoding Membangun Aplikasi Gen Al dengan Microsoft Azure_page_1.png";
import certDicodingGenAiP2 from "./assets/certificates/Dicoding Membangun Aplikasi Gen Al dengan Microsoft Azure_page_2.png";
import certDicodingGenAiP3 from "./assets/certificates/Dicoding Membangun Aplikasi Gen Al dengan Microsoft Azure_page_3.png";

// Dicoding Spec-Driven Development dengan Kiro
import certDicodingKiroP1 from "./assets/certificates/Dicoding Spec-Driven Development dengan Kiro_page_1.png";
import certDicodingKiroP2 from "./assets/certificates/Dicoding Spec-Driven Development dengan Kiro_page_2.png";
import certDicodingKiroP3 from "./assets/certificates/Dicoding Spec-Driven Development dengan Kiro_page_3.png";

function TransparentProfilePhoto({ src, alt, className }) {
  const [cleanSrc, setCleanSrc] = useState(src);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = src;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);

      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      // Filter out neutral studio-gray backdrop pixels (#b8b8b8 to #e5e5e5)
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        const isNeutral = Math.max(r, g, b) - Math.min(r, g, b) < 18;
        const isStudioGray = r >= 170 && g >= 170 && b >= 170;

        if (isNeutral && isStudioGray) {
          data[i + 3] = 0; // Make background transparent
        }
      }

      ctx.putImageData(imgData, 0, 0);
      setCleanSrc(canvas.toDataURL("image/png"));
    };
  }, [src]);

  return <img src={cleanSrc} alt={alt} className={className} />;
}

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showCVModal, setShowCVModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [visibleSections, setVisibleSections] = useState(new Set(["home"]));
  const [ripples, setRipples] = useState([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [formStatus, setFormStatus] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [activeProjectImageIndex, setActiveProjectImageIndex] = useState(0);
  const [selectedCert, setSelectedCert] = useState(null);
  const [showCertModal, setShowCertModal] = useState(false);
  const [activeCertPageIndex, setActiveCertPageIndex] = useState(0);
  const [zoomedImage, setZoomedImage] = useState(null);
  const [showAllCertifications, setShowAllCertifications] = useState(false);
  const [language, setLanguage] = useState("id");
  const [isCVLoading, setIsCVLoading] = useState(false);
  const [selectedDocPhoto, setSelectedDocPhoto] = useState(null);




  const t = (path) => {
    const keys = path.split(".");
    let current = translations[language];
    for (const key of keys) {
      if (current[key] === undefined) return path;
      current = current[key];
    }
    return current;
  };


  const handleScroll = () => {
    setIsScrolled(window.scrollY > 50);
    setShowBackToTop(window.scrollY > 300);

    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.scrollY;
    const progress = (scrollTop / (documentHeight - windowHeight)) * 100;
    setScrollProgress(progress);

    const sections = [
      "home",
      "about",
      "skills",
      "certifications",
      "education",
      "experience",
      "projects",
      "contact",
    ];
    
    const current = sections.find((section) => {
      const element = document.getElementById(section);
      if (element) {
        const rect = element.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      }
      return false;
    });
    if (current) setActiveSection(current);

    // Optimized Scroll reveal animation
    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.85;
        if (isVisible) {
          setVisibleSections(prev => {
            if (prev.has(section)) return prev;
            const next = new Set(prev);
            next.add(section);
            return next;
          });
        }
      }
    });
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []); // Run once on mount

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  const handleDownloadCV = () => {
    setIsCVLoading(true);
    // Path to the CV file in the public directory
    const cvUrl = "/My-Portfolio/cv/Aji-Mukti-Laksono-CV.pdf"; 
    setTimeout(() => {
      window.open(cvUrl, "_blank");
      setIsCVLoading(false);
    }, 1000);
  };

  const handleViewCV = () => {
    setShowCVModal(true);
  };

  const createRipple = (e) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    const newRipple = {
      id: Date.now(),
      x,
      y,
      size,
    };
    
    setRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  };


  const handleFormChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormStatus("sending");
    setErrorMsg("");

    const targetEmail = "ajimuktilaksono567@gmail.com";

    try {
      // 1. Direct AJAX POST to FormSubmit API (Delivers directly to inbox without opening apps)
      const res = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Name: formData.name,
          Email: formData.email,
          Subject: formData.subject || `Pesan Portofolio Baru dari ${formData.name}`,
          Message: formData.message,
          _subject: `Pesan Portofolio Baru dari ${formData.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      if (res.ok) {
        setFormStatus("sent");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setFormStatus(null), 8000);
        return;
      }
    } catch (err) {
      console.warn("Direct POST fallback triggered:", err);
    }

    // 2. Interactive Fallback: Open pre-filled Gmail Compose window if network API is blocked
    const subject = encodeURIComponent(formData.subject || `Pesan Portofolio dari ${formData.name}`);
    const body = encodeURIComponent(
      `Halo Aji,\n\nNama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}\n\n---\nDikirim melalui Portofolio`
    );
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${targetEmail}&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank");

    setFormStatus("sent");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setFormStatus(null), 8000);
  };


  // Prussian Petrol & Brushed Platinum Luxury Palette
  const colors = {
    dark: {
      bg: "#080C10", // Deep Carbon Slate
      card: "rgba(15, 23, 31, 0.66)", // Frosted Petrol Slate
      cardSolid: "#0F171F", // Solid Petrol Slate for Modals
      border: "rgba(152, 189, 212, 0.18)", // Brushed Platinum Hairline
      badgeBg: "rgba(152, 189, 212, 0.11)",
      badgeBorder: "rgba(152, 189, 212, 0.24)",
      subtleBg: "rgba(22, 34, 46, 0.65)",
      text: {
        primary: "#F1F5F8", // Crisp Platinum White
        secondary: "#94A6B4", // Cool Pewter Slate
        accent: "#98BDD4", // Satin Steel Blue
        onPrimary: "#0A1015", // Deep Carbon Ink on Platinum CTA
      },
      gradient: {
        primary: "linear-gradient(135deg, #E2ECF2 0%, #B8CCD9 100%)", // Brushed Platinum
        secondary: "linear-gradient(135deg, #0F171F 0%, #080C10 100%)",
      },
    },
    light: {
      bg: "#F5F8FA", // Porcelain Mist
      card: "rgba(255, 255, 255, 0.80)", // Frosted Porcelain White
      cardSolid: "#FFFFFF", // Crisp Porcelain for Modals
      border: "rgba(31, 58, 77, 0.15)", // Prussian Ink Hairline
      badgeBg: "rgba(31, 58, 77, 0.08)",
      badgeBorder: "rgba(31, 58, 77, 0.18)",
      subtleBg: "rgba(235, 241, 245, 0.85)",
      text: {
        primary: "#0F1820", // Deep Carbon Ink
        secondary: "#4B5E6D", // Muted Petrol Gray
        accent: "#1F3A4D", // Prussian Fountain-Pen Ink
        onPrimary: "#F6F8FA", // Crisp Porcelain on Prussian CTA
      },
      gradient: {
        primary: "linear-gradient(135deg, #1F3A4D 0%, #132634 100%)", // Prussian Petrol Ink
        secondary: "linear-gradient(135deg, #FFFFFF 0%, #EBF0F3 100%)",
      },
    },
  };

  const currentColors = isDarkMode ? colors.dark : colors.light;


  // Experience Data





  const getIssuerLogo = (issuer) => {
    if (issuer.startsWith("Microsoft")) return "https://github.com/microsoft.png";
    if (issuer.includes("Dicoding")) return "https://github.com/dicodingacademy.png";
    if (issuer.includes("IBM")) return "https://github.com/ibm.png";
    if (issuer.includes("Cisco")) return "https://github.com/cisco.png";
    if (issuer.includes("Coursera")) return "https://github.com/coursera.png";
    if (issuer.includes("Microsoft")) return "https://github.com/microsoft.png";
    
    let domain = "";
    if (issuer.includes("BSSN") || issuer.includes("Standardisasi")) domain = "bssn.go.id";
    else if (issuer.includes("Digitalent") || issuer.includes("Digital Talent")) domain = "kominfo.go.id";
    else if (issuer.includes("Aksademy") || issuer.includes("AKSADEMY")) domain = "aksademy.com";
    else if (issuer.includes("Bhayangkara")) domain = "ubharajaya.ac.id";

    if (domain) return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
    return null;
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: "transparent",
        color: currentColors.text.primary,
      }}
    >
      {/* 0. GLOBAL ANIMATED BACKGROUND: PRUSSIAN PETROL SATIN MIST & MICRO-STARDUST */}
      <PetrolSatinBackground isDarkMode={isDarkMode} />

      {/* 1. FIXED UI ELEMENTS - PERSISTENT ON SCROLL */}
      <div className={`fixed inset-0 z-50 pointer-events-none transition-opacity duration-1000 ${!isLoading ? 'opacity-100' : 'opacity-0'}`}>

        {/* Scroll Progress Indicator */}
        <div 
          className="absolute top-0 left-0 h-1 z-50 transition-all duration-300 pointer-events-auto"
          style={{
            width: `${scrollProgress}%`,
            background: currentColors.gradient.primary,
            boxShadow: isDarkMode 
              ? '0 0 10px rgba(152, 189, 212, 0.45)' 
              : '0 0 10px rgba(31, 58, 77, 0.25)',
          }}
        ></div>

        {/* Elegant Floating Navigation - LUXURY REFINED */}
        <nav
          className={`absolute left-1/2 -translate-x-1/2 transition-all duration-500 pointer-events-auto ${
            isScrolled ? "top-3 sm:top-4 w-[95%] max-w-6xl" : "top-0 w-full"
          }`}
        >
          <div 
            className={`mx-auto px-4 sm:px-5 lg:px-6 py-2 transition-all duration-500 ${
              isScrolled ? "rounded-2xl border backdrop-blur-3xl shadow-xl" : "backdrop-blur-sm border-b"
            }`}
            style={{
              backgroundColor: isScrolled
                ? isDarkMode
                  ? "rgba(11, 17, 24, 0.82)"
                  : "rgba(255, 255, 255, 0.86)"
                : "transparent",
              borderColor: currentColors.border,
            }}
          >
            <div className="flex items-center justify-between gap-2 h-12 sm:h-14 max-w-6xl mx-auto">
              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
                {[
                  "Home",
                  "About",
                  "Skills",
                  "Certifications",
                  "Education",
                  "Experience",
                  "Projects",
                  "Contact",
                ].map((item) => {
                  const sectionId = item.toLowerCase();
                  const isActive = activeSection === sectionId;
                  return (
                    <button
                      key={item}
                      onClick={() => scrollToSection(sectionId)}
                      className={`h-9 px-2.5 xl:px-3.5 text-xs xl:text-[13px] font-semibold rounded-xl whitespace-nowrap inline-flex items-center justify-center transition-all duration-200 ${
                        isActive ? "" : "opacity-75 hover:opacity-100"
                      }`}
                      style={{
                        color: isActive
                          ? currentColors.text.accent
                          : currentColors.text.primary,
                        backgroundColor: isActive
                          ? currentColors.badgeBg
                          : "transparent",
                        border: isActive
                          ? `1px solid ${currentColors.badgeBorder}`
                          : "1px solid transparent",
                      }}
                    >
                      {t(`nav.${sectionId}`)}
                    </button>
                  );
                })}
              </div>

              {/* Action Group */}
              <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
                <div
                  className="h-5 w-px mr-0.5"
                  style={{ backgroundColor: currentColors.border }}
                />

                <button
                  onClick={() => setLanguage(language === "en" ? "id" : "en")}
                  className="h-9 px-3 rounded-xl transition-all duration-200 hover:scale-[1.03] active:scale-95 inline-flex items-center justify-center gap-1.5 border flex-shrink-0"
                  style={{
                    backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(31, 58, 77, 0.04)",
                    color: currentColors.text.primary,
                    borderColor: currentColors.border,
                  }}
                  title={language === "en" ? "Switch Language" : "Ganti Bahasa"}
                >
                  <Languages size={15} />
                  <span className="text-xs font-bold uppercase leading-none">{language}</span>
                </button>

                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="h-9 w-9 rounded-xl transition-all duration-200 hover:scale-[1.03] active:scale-95 inline-flex items-center justify-center border flex-shrink-0"
                  style={{
                    backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(31, 58, 77, 0.04)",
                    borderColor: currentColors.border,
                    color: currentColors.text.accent,
                  }}
                  aria-label={language === "en" ? "Toggle Theme" : "Ganti Tema"}
                >
                  {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
                </button>

                <button
                  onClick={handleViewCV}
                  className="shimmer-effect h-9 px-3.5 xl:px-4 text-xs font-bold rounded-xl whitespace-nowrap transition-all duration-200 hover:scale-[1.03] active:scale-95 inline-flex items-center justify-center gap-1.5 shadow-md flex-shrink-0"
                  style={{
                    background: currentColors.gradient.primary,
                    color: currentColors.text.onPrimary,
                  }}
                >
                  <Download size={14} />
                  <span>{t('cv.download')}</span>
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden ml-auto h-10 w-10 rounded-xl inline-flex items-center justify-center transition-colors border flex-shrink-0"
                style={{
                  backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(31, 58, 77, 0.04)",
                  borderColor: currentColors.border,
                  color: currentColors.text.primary
                }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={language === "en" ? "Toggle menu" : "Buka/tutup menu"}
              >
                {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div
              className="lg:hidden mt-2 mx-auto w-[95%] rounded-2xl border backdrop-blur-3xl overflow-hidden shadow-2xl"
              style={{
                backgroundColor: isDarkMode ? "rgba(11, 17, 24, 0.96)" : "rgba(255, 255, 255, 0.96)",
                borderColor: currentColors.border,
              }}
            >
              <div className="p-4 space-y-1">
                {[
                  "Home",
                  "About",
                  "Skills",
                  "Certifications",
                  "Education",
                  "Experience",
                  "Projects",
                  "Contact",
                ].map((item) => {
                  const sectionId = item.toLowerCase();
                  return (
                    <button
                      key={item}
                      onClick={() => { scrollToSection(sectionId); setIsMenuOpen(false); }}
                      className="block w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all"
                      style={{
                        color: activeSection === sectionId ? currentColors.text.accent : currentColors.text.primary,
                        backgroundColor: activeSection === sectionId ? currentColors.badgeBg : "transparent",
                      }}
                    >
                      {t(`nav.${sectionId}`)}
                    </button>
                  );
                })}
                <div className="pt-3 mt-3 border-t space-y-2" style={{ borderColor: currentColors.border }}>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setLanguage(language === "en" ? "id" : "en")}
                      className="h-11 flex items-center justify-center gap-2 px-4 rounded-xl border text-xs font-bold uppercase transition-colors"
                      style={{ color: currentColors.text.primary, borderColor: currentColors.border }}
                    >
                      <Languages size={16} /> {language}
                    </button>
                    <button
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      className="h-11 flex items-center justify-center gap-2 px-4 rounded-xl border text-xs font-bold transition-colors"
                      style={{ color: currentColors.text.primary, borderColor: currentColors.border }}
                    >
                      {isDarkMode ? <Sun size={16} /> : <Moon size={16} />} {language === "en" ? "Theme" : "Tema"}
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      handleViewCV();
                    }}
                    className="shimmer-effect h-11 w-full px-4 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
                    style={{
                      background: currentColors.gradient.primary,
                      color: currentColors.text.onPrimary,
                    }}
                  >
                    <Download size={16} />
                    <span>{t("cv.download")}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Back to Top Button */}
        <button
          onClick={() => scrollToSection("home")}
          aria-hidden={!showBackToTop}
          tabIndex={showBackToTop ? 0 : -1}
          className={`absolute bottom-8 right-8 p-3 rounded-full transition-all duration-500 shadow-2xl hover:scale-110 flex items-center justify-center ${
            showBackToTop
              ? "opacity-100 translate-y-0 visible pointer-events-auto"
              : "opacity-0 translate-y-10 invisible pointer-events-none"
          }`}
          style={{
            background: currentColors.gradient.primary,
            color: currentColors.text.onPrimary,
            boxShadow: isDarkMode
              ? '0 10px 25px rgba(152, 189, 212, 0.24)'
              : '0 10px 25px rgba(31, 58, 77, 0.28)',
          }}
          aria-label={language === "en" ? "Back to top" : "Kembali ke atas"}
        >
          <ArrowUpRight className="transform -rotate-45" size={24} />
        </button>
      </div>

      {/* 2. SCROLLABLE CONTENT WITH REVEAL ANIMATION */}
      <div className={`relative z-10 ${!isLoading ? 'animate-reveal-content opacity-100' : 'opacity-0 pointer-events-none'}`}>

      {/* Hero Section - Inspired by Pinterest Reference */}
      <section
        id="home"
        className="scroll-mt-24 relative min-h-[90vh] sm:min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8"
      >
        {/* Background Ambient Glows (Seamless Multi-Stop Radial Gradients — Zero Rectangular Filter Bounds) */}
        <div
          className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[38rem] h-[38rem] pointer-events-none"
          style={{
            background: isDarkMode
              ? "radial-gradient(circle, rgba(68, 118, 150, 0.14) 0%, rgba(68, 118, 150, 0.06) 38%, rgba(68, 118, 150, 0.015) 64%, rgba(68, 118, 150, 0) 78%)"
              : "radial-gradient(circle, rgba(31, 58, 77, 0.07) 0%, rgba(31, 58, 77, 0.03) 38%, rgba(31, 58, 77, 0.008) 64%, rgba(31, 58, 77, 0) 78%)",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            
            {/* Left Column - Typography & Intro */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <p
                className="text-lg sm:text-xl font-bold tracking-wider mb-2 uppercase"
                style={{ color: currentColors.text.accent }}
              >
                {t('hero.greeting')}
              </p>

              <h1
                className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-4"
                style={{ color: currentColors.text.primary }}
              >
                Aji Mukti<br />
                <span
                  className="text-transparent bg-clip-text"
                  style={{
                    backgroundImage: isDarkMode
                      ? "linear-gradient(135deg, #FFFFFF 0%, #B8D0E0 52%, #6E9AB5 100%)"
                      : "linear-gradient(135deg, #1F3A4D 0%, #3B698A 52%, #0F1820 100%)",
                  }}
                >
                  Laksono
                </span>
              </h1>

              <div
                className="flex items-center justify-center lg:justify-start gap-2 text-lg sm:text-xl font-bold mb-6"
                style={{ color: currentColors.text.primary }}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full animate-ping"
                  style={{ backgroundColor: currentColors.text.accent }}
                />
                <span>{t('hero.roleBadge')}</span>
              </div>

              <p
                className="text-base sm:text-lg mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0 opacity-90"
                style={{ color: currentColors.text.secondary }}
              >
                {t('hero.description')}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3.5 justify-center lg:justify-start mb-10">
                <button
                  onClick={(e) => { createRipple(e); scrollToSection("projects"); }}
                  className="relative overflow-hidden h-12 px-7 rounded-xl font-bold transition-all duration-300 hover:scale-[1.03] active:scale-95 hover:shadow-[0_8px_25px_rgba(31,58,77,0.28)] inline-flex items-center justify-center gap-2 text-sm sm:text-base shadow-lg"
                  style={{
                    background: currentColors.gradient.primary,
                    color: currentColors.text.onPrimary,
                  }}
                >
                  <span>{t('hero.viewProjects')}</span>
                  <ArrowUpRight size={18} />
                </button>

                <button
                  onClick={(e) => { createRipple(e); scrollToSection("contact"); }}
                  className="relative overflow-hidden h-12 px-7 rounded-xl font-bold transition-all duration-300 border text-sm sm:text-base hover:scale-[1.03] active:scale-95 inline-flex items-center justify-center gap-2 backdrop-blur-md shadow-sm"
                  style={{
                    borderColor: currentColors.border,
                    color: currentColors.text.primary,
                    backgroundColor: currentColors.card,
                  }}
                >
                  <span>{t('hero.getInTouch')}</span>
                </button>
              </div>

              {/* Social Links Row */}
              <div className="flex items-center justify-center lg:justify-start gap-4">
                {[
                  { icon: <Github size={20} />, href: professionalData.github, label: "GitHub" },
                  { icon: <Linkedin size={20} />, href: professionalData.linkedin, label: "LinkedIn" },
                  { icon: <Instagram size={20} />, href: professionalData.instagram, label: "Instagram" },
                  { icon: <Mail size={20} />, href: `mailto:${professionalData.email}`, label: "Email" },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-11 h-11 rounded-xl flex items-center justify-center border backdrop-blur-md transition-all duration-300 hover:scale-110 shadow-sm"
                    style={{
                      backgroundColor: currentColors.card,
                      borderColor: currentColors.border,
                      color: currentColors.text.primary,
                    }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Right Column - Background-Free Half-Body Cutout Portrait */}
            <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end items-center">
              <div className="relative w-full max-w-md flex justify-center items-center">
                
                {/* Seamless Radial Studio Halo (Tapers smoothly to 0 well before container edges — zero box clipping) */}
                <div
                  className="absolute -inset-16 sm:-inset-24 pointer-events-none"
                  style={{
                    background: isDarkMode
                      ? "radial-gradient(50% 50% at 50% 46%, rgba(110, 154, 181, 0.22) 0%, rgba(68, 118, 150, 0.11) 34%, rgba(31, 58, 77, 0.035) 58%, rgba(15, 23, 31, 0) 76%)"
                      : "radial-gradient(50% 50% at 50% 46%, rgba(31, 58, 77, 0.11) 0%, rgba(110, 154, 181, 0.055) 36%, rgba(110, 154, 181, 0.015) 60%, rgba(245, 248, 250, 0) 78%)",
                  }}
                />

                {/* Direct Half-Body Cutout Portrait with Smooth S-Curve Bottom Fade */}
                <div className="relative z-10 w-64 h-[22rem] sm:w-80 sm:h-[26rem] lg:w-[24rem] lg:h-[29rem] flex items-end justify-center">
                  <img
                    src={profilePhotoNobg}
                    alt={professionalData.name}
                    className="w-full h-full object-contain object-bottom transition-transform duration-700 hover:scale-[1.03]"
                    style={{
                      maskImage:
                        "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 58%, rgba(0,0,0,0.96) 65%, rgba(0,0,0,0.85) 72%, rgba(0,0,0,0.66) 79%, rgba(0,0,0,0.43) 86%, rgba(0,0,0,0.21) 92%, rgba(0,0,0,0.06) 96.5%, rgba(0,0,0,0) 100%)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 58%, rgba(0,0,0,0.96) 65%, rgba(0,0,0,0.85) 72%, rgba(0,0,0,0.66) 79%, rgba(0,0,0,0.43) 86%, rgba(0,0,0,0.21) 92%, rgba(0,0,0,0.06) 96.5%, rgba(0,0,0,0) 100%)",
                    }}
                  />
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Section - RESPONSIVE */}
      <section
        id="about"
        className={`scroll-mt-24 relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has("about") ? "scroll-reveal visible" : "scroll-reveal"}`}
      >
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <div
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm mb-4 border"
              style={{
                backgroundColor: currentColors.badgeBg,
                borderColor: currentColors.badgeBorder,
                color: currentColors.text.accent,
              }}
            >
               <User size={16} />
              <span>{t('about.badge')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              {t('about.title')}
            </h2>
            <p
              className="text-base sm:text-lg max-w-2xl mx-auto px-4"
              style={{ color: currentColors.text.secondary }}
            >
              {t('about.description').replace('{yearsOfExperience}', professionalData.yearsOfExperience)}
            </p>
          </div>

          <CleanAbout 
            t={t} 
            isDarkMode={isDarkMode} 
            currentColors={currentColors} 
            professionalData={professionalData} 
          />
        </div>
      </section>

      {/* Skills Section - Refactored */}
      <Skills
        visibleSections={visibleSections}
        isDarkMode={isDarkMode}
        currentColors={currentColors}
        t={t}
      />

      {/* Certifications Section - RESPONSIVE */}
      <section
        id="certifications"
        className={`scroll-mt-24 relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has("certifications") ? "scroll-reveal visible" : "scroll-reveal"}`}
      >
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <div
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm mb-4 border"
              style={{
                backgroundColor: currentColors.badgeBg,
                borderColor: currentColors.badgeBorder,
                color: currentColors.text.accent,
              }}
            >
              <Award size={16} />
              <span>{t('certifications.badge')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              {t('certifications.title')}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {(showAllCertifications ? certificationsData : certificationsData.slice(0, 3)).map((cert, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setSelectedCert(cert);
                  setActiveCertPageIndex(0);
                  setShowCertModal(true);
                }}
                className="group relative p-1 rounded-3xl transition-all duration-500 hover:scale-[1.03] cursor-pointer"
                style={{
                  background: isDarkMode
                    ? "linear-gradient(135deg, rgba(152, 189, 212, 0.22) 0%, rgba(71, 122, 153, 0.12) 100%)"
                    : "linear-gradient(135deg, rgba(31, 58, 77, 0.14) 0%, rgba(92, 128, 153, 0.08) 100%)",
                }}
              >
                  <div
                    className="relative h-full p-6 rounded-[22px] overflow-hidden backdrop-blur-xl transition-all duration-500"
                    style={{
                      backgroundColor: isDarkMode ? "rgba(15, 23, 31, 0.84)" : "rgba(255, 255, 255, 0.90)",
                      border: `1px solid ${currentColors.border}`,
                    }}
                  >
                  {/* Decorative Background Elements */}
                  <div className="absolute -right-10 -top-10 w-32 h-32 bg-[#6E9AB5]/10 rounded-full blur-3xl group-hover:bg-[#6E9AB5]/20 transition-colors duration-500"></div>

                  <div className="flex flex-col h-full relative z-10">
                    <div className="mb-4 relative">
                      <div className="w-full aspect-[16/10] rounded-xl overflow-hidden shadow-sm border border-black/5 relative group-hover:scale-[1.02] transition-transform duration-500 bg-white">
                        {/* Actual Certificate Document Image Preview (Clean) */}
                        <img
                          src={cert.icon}
                          alt={cert.name[language]}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />

                        {/* Hover Action Overlay ONLY */}
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center z-20">
                          <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500 flex items-center gap-2 text-white font-bold text-xs shadow-lg">
                            <Eye size={16} />
                            <span>{language === 'en' ? 'View Certificate' : 'Lihat Sertifikat'}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex-grow flex flex-col justify-between pt-2">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold leading-tight group-hover:opacity-80 transition-opacity mb-2" style={{ color: currentColors.text.primary }}>
                          {cert.name[language]}
                        </h3>
                        
                        <div className="flex items-center gap-3 mb-4">
                          {getIssuerLogo(cert.issuer) ? (
                            <img 
                              src={getIssuerLogo(cert.issuer)} 
                              alt={cert.issuer} 
                              className="w-6 h-6 object-contain rounded-sm shadow-sm"
                              onError={(e) => { e.target.style.display = 'none'; }}
                            />
                          ) : (
                            <Award size={20} style={{ color: currentColors.text.accent }} />
                          )}
                          <p className="text-sm font-semibold" style={{ color: currentColors.text.accent }}>
                            {cert.issuer}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: isDarkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)" }}>
                        <div className="flex items-center gap-1.5 text-xs font-semibold opacity-70" style={{ color: currentColors.text.secondary }}>
                          <Calendar size={14} />
                          {cert.year}
                        </div>

                        {cert.credential ? (
                          <div className="flex items-center gap-1.5 min-w-0 group-hover:opacity-80 transition-opacity">
                            <span className="text-xs font-semibold opacity-60 uppercase tracking-wider flex-shrink-0" style={{ color: currentColors.text.secondary }}>ID:</span>
                            <span
                              className="font-mono text-xs font-bold truncate max-w-[150px] sm:max-w-[175px]"
                              style={{ color: currentColors.text.primary }}
                              title={cert.credential}
                            >
                              {cert.credential}
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-xs font-semibold text-emerald-500">
                            <CheckCircle2 size={13} />
                            <span>{t("certifications.verified")}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All / Collapse Button */}
          {certificationsData.length > 3 && (
            <div className="mt-12 text-center">
              <button
                onClick={() => setShowAllCertifications(!showAllCertifications)}
                className="group h-12 px-7 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2.5 transition-all duration-300 hover:scale-[1.03] active:scale-95 border shadow-md backdrop-blur-md"
                style={{
                  backgroundColor: currentColors.card,
                  borderColor: currentColors.border,
                  color: currentColors.text.primary,
                }}
              >
                <span>
                  {showAllCertifications
                    ? language === "en"
                      ? "Show Featured Only"
                      : "Tampilkan Sertifikat Unggulan Saja"
                    : language === "en"
                      ? `View All Certifications (${certificationsData.length})`
                      : `Lihat Semua Sertifikat (${certificationsData.length})`}
                </span>
                <ChevronDown
                  size={18}
                  style={{ color: currentColors.text.accent }}
                  className={`transition-transform duration-500 group-hover:translate-y-0.5 ${
                    showAllCertifications ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Education Section - RESPONSIVE */}
      <section
        id="education"
        className={`scroll-mt-24 relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has("education") ? "scroll-reveal visible" : "scroll-reveal"}`}
      >
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <div
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm mb-4 border"
              style={{
                backgroundColor: currentColors.badgeBg,
                borderColor: currentColors.badgeBorder,
                color: currentColors.text.accent,
              }}
            >
              <GraduationCap size={16} />
              <span>{t("education.badge")}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              {t("education.title")}
            </h2>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {educationData.map((edu) => (
              <div key={edu.id} className="relative mb-8 sm:mb-10 w-full">
                <div
                  className="p-6 sm:p-8 lg:p-9 rounded-2xl sm:rounded-3xl border backdrop-blur-md transition-all duration-300 hover:shadow-2xl group"
                  style={{
                    backgroundColor: currentColors.card,
                    borderColor: currentColors.border,
                    boxShadow: isDarkMode
                      ? "0 10px 30px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.06)"
                      : "0 10px 30px rgba(15, 24, 32, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b" style={{ borderColor: currentColors.border }}>
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl p-2 flex items-center justify-center flex-shrink-0 bg-white shadow-md border border-slate-200/80 transition-transform duration-300 group-hover:scale-105">
                        {edu.logo ? (
                          <img
                            src={edu.logo}
                            alt={edu.institution}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              e.target.style.display = "none";
                            }}
                          />
                        ) : (
                          <GraduationCap size={28} style={{ color: currentColors.text.accent }} />
                        )}
                      </div>

                      <div>
                        <h3
                          className="text-xl sm:text-2xl font-extrabold tracking-tight"
                          style={{ color: currentColors.text.primary }}
                        >
                          {edu.degree[language]}
                        </h3>
                        <p
                          className="font-bold text-sm sm:text-base mt-0.5"
                          style={{ color: currentColors.text.accent }}
                        >
                          {edu.institution} — {edu.faculty[language]}
                        </p>
                        <div
                          className="flex items-center gap-1.5 text-xs sm:text-sm mt-1.5 opacity-80"
                          style={{ color: currentColors.text.secondary }}
                        >
                          <MapPin size={14} className="flex-shrink-0" style={{ color: currentColors.text.accent }} />
                          <span>{typeof edu.location === "object" ? edu.location[language] : edu.location}</span>
                        </div>
                      </div>
                    </div>

                    <div
                      className="self-start sm:self-auto flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold backdrop-blur-sm border shadow-sm flex-shrink-0"
                      style={{
                        backgroundColor: currentColors.badgeBg,
                        borderColor: currentColors.badgeBorder,
                        color: currentColors.text.accent,
                      }}
                    >
                      <Calendar size={14} className="flex-shrink-0" />
                      <span>{edu.period[language]}</span>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <ul className="space-y-3">
                      {edu.highlights[language].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm sm:text-base">
                          <ChevronRight size={18} className="flex-shrink-0 mt-0.5" style={{ color: currentColors.text.accent }} />
                          <span style={{ color: currentColors.text.secondary }} className="leading-relaxed">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {edu.coursework && edu.coursework[language]?.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {edu.coursework[language].map((course, cIdx) => (
                          <span
                            key={cIdx}
                            className="px-3 py-1 text-xs font-semibold rounded-lg border shadow-xs"
                            style={{
                              backgroundColor: currentColors.subtleBg,
                              borderColor: currentColors.border,
                              color: currentColors.text.secondary,
                            }}
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section - RESPONSIVE TIMELINE */}
      <section
        id="experience"
        className={`scroll-mt-24 relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has("experience") ? "scroll-reveal visible" : "scroll-reveal"}`}
      >
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <div
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm mb-4 border"
              style={{
                backgroundColor: currentColors.badgeBg,
                borderColor: currentColors.badgeBorder,
                color: currentColors.text.accent,
              }}
            >
              <Briefcase size={16} />
              <span>{t('experience.badge')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              {t('experience.title')}
            </h2>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {experienceData.map((exp, idx) => (
              <div
                key={idx}
                className="relative mb-8 sm:mb-12 w-full"
              >
                <div
                  className="p-6 sm:p-8 lg:p-9 rounded-2xl sm:rounded-3xl border backdrop-blur-md transition-all duration-300 hover:shadow-2xl group"
                  style={{
                    backgroundColor: currentColors.card,
                    borderColor: currentColors.border,
                    boxShadow: isDarkMode
                      ? "0 10px 30px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.06)"
                      : "0 10px 30px rgba(15, 24, 32, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
                  }}
                >
                  {/* Card Header: Official Logo + Title + Organization + Period */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b" style={{ borderColor: currentColors.border }}>
                    <div className="flex items-center gap-4">
                      {/* Logo Pemerintah Kota Bekasi */}
                      {exp.logo && (
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl p-1.5 flex items-center justify-center flex-shrink-0 bg-white shadow-md border border-slate-200/80 transition-transform duration-300 group-hover:scale-105">
                          <img
                            src={exp.logo}
                            alt={exp.company}
                            className="w-full h-full object-contain drop-shadow-sm"
                          />
                        </div>
                      )}

                      <div>
                        <h3
                          className="text-xl sm:text-2xl font-extrabold tracking-tight"
                          style={{ color: currentColors.text.primary }}
                        >
                          {exp.position[language]}
                        </h3>
                        <p
                          className="font-bold text-sm sm:text-base mt-0.5"
                          style={{ color: currentColors.text.accent }}
                        >
                          {exp.company}
                        </p>
                        <div
                          className="flex items-center gap-1.5 text-xs sm:text-sm mt-1.5 opacity-80"
                          style={{ color: currentColors.text.secondary }}
                        >
                          <MapPin size={14} className="flex-shrink-0" style={{ color: currentColors.text.accent }} />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Period Pill Badge */}
                    <div
                      className="self-start sm:self-auto flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold backdrop-blur-sm border shadow-sm flex-shrink-0"
                      style={{
                        backgroundColor: currentColors.badgeBg,
                        borderColor: currentColors.badgeBorder,
                        color: currentColors.text.accent,
                      }}
                    >
                      <Calendar size={14} className="flex-shrink-0" />
                      <span>{exp.period[language]}</span>
                    </div>
                  </div>

                  {/* Landscape 2-Column Split: Left Details + Right Landscape Card Deck */}
                  <div className="grid lg:grid-cols-12 gap-8 items-center">
                    {/* Left Column: Responsibilities & Tech Stack */}
                    <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                      <div>
                        <h4
                          className="text-xs font-bold uppercase tracking-wider mb-3.5 opacity-70"
                          style={{ color: currentColors.text.secondary }}
                        >
                          {language === "en"
                            ? "Key Responsibilities & Activities"
                            : "Tanggung Jawab & Kegiatan Utama"}
                        </h4>
                        <ul className="space-y-3">
                          {exp.achievements[language].map((achievement, aIdx) => (
                            <li key={aIdx} className="flex items-start gap-3 text-sm sm:text-base">
                              <ChevronRight
                                size={18}
                                className="flex-shrink-0 mt-0.5"
                                style={{ color: currentColors.text.accent }}
                              />
                              <span
                                style={{ color: currentColors.text.secondary }}
                                className="leading-relaxed"
                              >
                                {achievement}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack Pills */}
                      {exp.technologies && exp.technologies.length > 0 && (
                        <div>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-3 py-1 text-xs font-semibold rounded-lg border shadow-xs"
                                style={{
                                  backgroundColor: currentColors.subtleBg,
                                  borderColor: currentColors.border,
                                  color: currentColors.text.secondary,
                                }}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right Column: Landscape Fanned Card Deck */}
                    <div className="lg:col-span-6 flex items-center justify-center">
                      {exp.documentation && exp.documentation.length > 0 && (
                        <ExperienceCardDeck
                          photos={exp.documentation}
                          language={language}
                          isDarkMode={isDarkMode}
                          currentColors={currentColors}
                          onSelectPhoto={(photo) => setSelectedDocPhoto(photo)}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section - CURVED 3D SLIDER (Pinterest Design) */}
      <CurvedProjectsSlider
        projects={projectsData}
        designProjects={designProjectsData}
        desktopDesignProjects={desktopDesignProjects}
        mobileDesignProjects={mobileDesignProjects}
        language={language}
        isDarkMode={isDarkMode}
        currentColors={currentColors}
        t={t}
        visibleSections={visibleSections}
        onSelectProject={(project) => {
          setSelectedProject(project);
          setActiveProjectImageIndex(0);
          setShowProjectModal(true);
        }}
      />

      {/* Contact Section - RESPONSIVE */}
      <section
        id="contact"
        className={`scroll-mt-24 relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has("contact") ? "scroll-reveal visible" : "scroll-reveal"}`}
      >
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <div
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm mb-4 border"
              style={{
                backgroundColor: currentColors.badgeBg,
                borderColor: currentColors.badgeBorder,
                color: currentColors.text.accent,
              }}
            >
              <Mail size={16} />
              <span>{t('contact.badge')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              {t('contact.title')}
            </h2>
            <p
              className="text-base sm:text-lg max-w-2xl mx-auto px-4"
              style={{ color: currentColors.text.secondary }}
            >
              {t('contact.subtitle')}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
            {/* Contact Information */}
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h3
                  className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6"
                  style={{ color: currentColors.text.primary }}
                >
                  {t('contact.info.title')}
                </h3>

                <div className="space-y-4 sm:space-y-6">
                  <a
                    href={`mailto:${professionalData.email}`}
                    className="flex items-center gap-3 sm:gap-4 group"
                  >
                    <div
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center border transition-all duration-300 group-hover:scale-110 flex-shrink-0"
                      style={{
                        backgroundColor: currentColors.badgeBg,
                        borderColor: currentColors.badgeBorder,
                        color: currentColors.text.accent,
                      }}
                    >
                      <Mail size={18} />
                    </div>
                    <div className="min-w-0">
                      <div
                        className="text-xs sm:text-sm"
                        style={{ color: currentColors.text.secondary }}
                      >
                        {t('contact.info.email')}
                      </div>
                      <div
                        className="font-medium group-hover:opacity-80 transition-opacity text-sm sm:text-base truncate"
                        style={{ color: currentColors.text.primary }}
                      >
                        {professionalData.email}
                      </div>
                    </div>
                  </a>

                  <a
                    href={professionalData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 sm:gap-4 group"
                  >
                    <div
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center border transition-all duration-300 group-hover:scale-110 flex-shrink-0"
                      style={{
                        backgroundColor: currentColors.badgeBg,
                        borderColor: currentColors.badgeBorder,
                        color: currentColors.text.accent,
                      }}
                    >
                      <Linkedin size={18} />
                    </div>
                    <div className="min-w-0">
                      <div
                        className="text-xs sm:text-sm"
                        style={{ color: currentColors.text.secondary }}
                      >
                        {t('contact.info.linkedin')}
                      </div>
                      <div
                        className="font-medium group-hover:opacity-80 transition-opacity text-sm sm:text-base truncate"
                        style={{ color: currentColors.text.primary }}
                      >
                        in/{professionalData.linkedin.split("/").pop()}
                      </div>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 sm:gap-4">
                    <div
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center border flex-shrink-0"
                      style={{
                        backgroundColor: currentColors.badgeBg,
                        borderColor: currentColors.badgeBorder,
                        color: currentColors.text.accent,
                      }}
                    >
                      <MapPin size={18} />
                    </div>
                    <div className="min-w-0">
                      <div
                        className="text-xs sm:text-sm"
                        style={{ color: currentColors.text.secondary }}
                      >
                        {t('contact.info.location')}
                      </div>
                      <div
                        className="font-medium text-sm sm:text-base"
                        style={{ color: currentColors.text.primary }}
                      >
                        {professionalData.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4
                  className="text-base sm:text-lg font-semibold mb-4"
                  style={{ color: currentColors.text.primary }}
                >
                  {t('contact.info.connect')}
                </h4>
                <div className="flex gap-3 sm:gap-4">
                  <a
                    href={professionalData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub: Ajimukti-Laksono"
                    className="p-2 sm:p-3 rounded-lg transition-all duration-300 hover:scale-110"
                    style={{
                      backgroundColor: isDarkMode
                        ? "rgba(255, 255, 255, 0.05)"
                        : "rgba(0, 0, 0, 0.05)",
                      color: currentColors.text.primary,
                    }}
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={professionalData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="LinkedIn: Aji Laksono"
                    className="p-2 sm:p-3 rounded-lg transition-all duration-300 hover:scale-110"
                    style={{
                      backgroundColor: isDarkMode
                        ? "rgba(255, 255, 255, 0.05)"
                        : "rgba(0, 0, 0, 0.05)",
                      color: currentColors.text.primary,
                    }}
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href={professionalData.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Instagram: @${professionalData.instagramHandle}`}
                    className="p-2 sm:p-3 rounded-lg transition-all duration-300 hover:scale-110"
                    style={{
                      backgroundColor: isDarkMode
                        ? "rgba(255, 255, 255, 0.05)"
                        : "rgba(0, 0, 0, 0.05)",
                      color: currentColors.text.primary,
                    }}
                  >
                    <Instagram size={20} />
                  </a>
                </div>
              </div>

              {/* Instagram contact row */}
              <a
                href={professionalData.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 group mt-4"
              >
                <div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center border transition-all duration-300 group-hover:scale-110 flex-shrink-0"
                  style={{
                    backgroundColor: currentColors.badgeBg,
                    borderColor: currentColors.badgeBorder,
                    color: currentColors.text.accent,
                  }}
                >
                  <Instagram size={18} />
                </div>
                <div className="min-w-0">
                  <div
                    className="text-xs sm:text-sm"
                    style={{ color: currentColors.text.secondary }}
                  >
                    Instagram
                  </div>
                  <div
                    className="font-medium group-hover:opacity-80 transition-opacity text-sm sm:text-base truncate"
                    style={{ color: currentColors.text.primary }}
                  >
                    @{professionalData.instagramHandle}
                  </div>
                </div>
              </a>
            </div>

            {/* Contact Form - RESPONSIVE */}
            <div
              className="p-6 sm:p-8 rounded-xl border backdrop-blur-md"
              style={{
                backgroundColor: currentColors.card,
                borderColor: currentColors.border,
                boxShadow: isDarkMode
                  ? "0 20px 40px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.06)"
                  : "0 20px 40px rgba(15, 24, 32, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85)",
              }}
            >
              <h3
                className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6"
                style={{ color: currentColors.text.primary }}
              >
                {t('contact.form.title')}
              </h3>

              <form className="space-y-4 sm:space-y-6" onSubmit={handleSendMessage}>
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: currentColors.text.primary }}
                    >
                      {t('contact.form.labels.name')} <span style={{ color: "#ef4444" }}>*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all duration-300 focus:ring-2 focus:outline-none text-sm sm:text-base border"
                      style={{
                        backgroundColor: isDarkMode
                          ? "rgba(255, 255, 255, 0.05)"
                          : "rgba(0, 0, 0, 0.05)",
                        borderColor: currentColors.border,
                        color: currentColors.text.primary,
                      }}
                      placeholder={t('contact.form.placeholders.name')}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: currentColors.text.primary }}
                    >
                      {t('contact.form.labels.email')} <span style={{ color: "#ef4444" }}>*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleFormChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all duration-300 focus:ring-2 focus:outline-none text-sm sm:text-base border"
                      style={{
                        backgroundColor: isDarkMode
                          ? "rgba(255, 255, 255, 0.05)"
                          : "rgba(0, 0, 0, 0.05)",
                        borderColor: currentColors.border,
                        color: currentColors.text.primary,
                      }}
                      placeholder={t('contact.form.placeholders.email')}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: currentColors.text.primary }}
                  >
                    {t('contact.form.labels.subject')}
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleFormChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all duration-300 focus:ring-2 focus:outline-none text-sm sm:text-base border"
                    style={{
                      backgroundColor: isDarkMode
                        ? "rgba(255, 255, 255, 0.05)"
                        : "rgba(0, 0, 0, 0.05)",
                      borderColor: currentColors.border,
                      color: currentColors.text.primary,
                    }}
                    placeholder={t('contact.form.placeholders.subject')}
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: currentColors.text.primary }}
                  >
                    {t('contact.form.labels.message')} <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <textarea
                    rows="4"
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all duration-300 focus:ring-2 focus:outline-none resize-none text-sm sm:text-base border"
                    style={{
                      backgroundColor: isDarkMode
                        ? "rgba(255, 255, 255, 0.05)"
                        : "rgba(0, 0, 0, 0.05)",
                      borderColor: currentColors.border,
                      color: currentColors.text.primary,
                    }}
                    placeholder={t('contact.form.placeholders.message')}
                  ></textarea>
                </div>

                {formStatus === "sent" && (
                  <div
                    className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium"
                    style={{
                      backgroundColor: "rgba(16, 185, 129, 0.1)",
                      color: "#10b981",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                    }}
                  >
                    <CheckCircle2 size={18} />
                    {t('contact.form.messages.success')}
                  </div>
                )}

                {formStatus === "error" && (
                  <div
                    className="px-4 py-3 rounded-lg text-sm font-medium"
                    style={{
                      backgroundColor: "rgba(239, 68, 68, 0.1)",
                      color: "#ef4444",
                      border: "1px solid rgba(239, 68, 68, 0.3)",
                    }}
                  >
                    <div className="font-semibold mb-1">❌ {t('contact.form.messages.error')}</div>
                    {errorMsg && <div className="text-xs opacity-80 font-mono break-all">{errorMsg}</div>}
                  </div>
                )}

                <ConfettiSubmitButton
                  status={formStatus}
                  language={language}
                  disabled={formStatus === "sending"}
                  currentColors={currentColors}
                />
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - RESPONSIVE */}
      <footer
        className="relative py-8 sm:py-12 px-4 sm:px-6 lg:px-8 border-t"
        style={{ borderColor: currentColors.border }}
      >
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8">
            <div className="text-center md:text-left">
              <div
                className="text-xl sm:text-2xl font-bold mb-2"
                style={{ color: currentColors.text.primary }}
              >
                {professionalData.name}
              </div>
              <p
                className="text-xs sm:text-sm"
                style={{ color: currentColors.text.secondary }}
              >
                {t('footer.subtitle')}
              </p>
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
              <a
                href={professionalData.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="transition-all duration-300 hover:opacity-80 hover:scale-110"
                style={{ color: currentColors.text.secondary }}
              >
                <Github size={20} />
              </a>
              <a
                href={professionalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="transition-all duration-300 hover:opacity-80 hover:scale-110"
                style={{ color: currentColors.text.secondary }}
              >
                <Linkedin size={20} />
              </a>
              <a
                href={professionalData.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                className="transition-all duration-300 hover:opacity-80 hover:scale-110"
                style={{ color: currentColors.text.secondary }}
              >
                <Instagram size={20} />
              </a>
              <a
                href={`mailto:${professionalData.email}`}
                title="Email"
                className="transition-all duration-300 hover:opacity-80 hover:scale-110"
                style={{ color: currentColors.text.secondary }}
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div
            className="mt-6 sm:mt-8 pt-6 sm:pt-8 text-center border-t"
            style={{ borderColor: currentColors.border }}
          >
            <p
              className="text-xs sm:text-sm"
              style={{ color: currentColors.text.secondary }}
            >
              © {new Date().getFullYear()} {professionalData.name}. {t('footer.rights')}
            </p>
            <p
              className="text-xs mt-2"
              style={{ color: currentColors.text.secondary }}
            >
              {t('footer.builtWith')}
            </p>
          </div>
        </div>
      </footer>



      {/* Custom Animations */}
      <style>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes gridMove {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        
        @keyframes float-slower {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(20px) translateX(-10px); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.1); }
        }
        
        @keyframes pulse-slower {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.15; transform: scale(1.05); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes shimmer-progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        @keyframes reveal-content {
          0% { 
            opacity: 0; 
            transform: translateY(30px);
            filter: blur(10px);
          }
          100% { 
            opacity: 1; 
            transform: translateY(0);
            filter: blur(0);
          }
        }

        .animate-reveal-content {
          animation: reveal-content 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .ease-custom {
          transition-timing-function: cubic-bezier(0.87, 0, 0.13, 1);
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }

        .animate-shimmer-progress {
          animation: shimmer-progress 2s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }

        .animate-gradient-x {
          animation: gradient-x 15s ease infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 20s ease-in-out infinite;
        }
        
        .animate-float-slower {
          animation: float-slower 25s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
        
        .animate-pulse-slower {
          animation: pulse-slower 12s ease-in-out infinite;
        }

        .scale-in {
          animation: scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        .scroll-reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .scroll-reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
      </div>

      {/* MODALS RENDERED OUTSIDE CONTENT WRAPPER FOR BETTER STACKING & VISIBILITY */}
      {/* Project Detail Modal */}
      {showProjectModal && selectedProject && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 backdrop-blur-md transition-all duration-300 fade-in"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.85)" }}
          onClick={() => setShowProjectModal(false)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden flex flex-col sm:flex-row shadow-2xl border transition-all duration-500 scale-in"
            style={{
              backgroundColor: currentColors.cardSolid,
              borderColor: currentColors.border,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image */}
            <div className="w-full sm:w-1/2 h-64 sm:h-auto overflow-hidden bg-black/20 relative group">
              <img
                src={Array.isArray(selectedProject.image) ? selectedProject.image[activeProjectImageIndex] : selectedProject.image}
                alt={selectedProject.title[language]}
                className="w-full h-full object-cover transition-transform duration-500"
              />
              {Array.isArray(selectedProject.image) && selectedProject.image.length > 1 && (
                <>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setActiveProjectImageIndex(prev => prev > 0 ? prev - 1 : selectedProject.image.length - 1); }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setActiveProjectImageIndex(prev => prev < selectedProject.image.length - 1 ? prev + 1 : 0); }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight size={20} />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-black/30 px-3 py-1.5 rounded-full backdrop-blur-sm">
                    {selectedProject.image.map((_, i) => (
                      <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === activeProjectImageIndex ? 'bg-white' : 'bg-white/40'}`} />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Modal Content */}
            <div 
              className="w-full sm:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col"
              style={{ backgroundColor: currentColors.cardSolid }}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span
                    className="text-xs font-semibold px-2 py-1 rounded-full mb-2 inline-block shadow-sm"
                    style={{
                      background: currentColors.gradient.primary,
                      color: currentColors.text.onPrimary,
                    }}
                  >
                    {selectedProject.client[language]}
                  </span>
                  <h3
                    className="text-2xl sm:text-3xl font-bold mt-1"
                    style={{ color: currentColors.text.primary }}
                  >
                    {selectedProject.title[language]}
                  </h3>
                </div>
                <button
                  onClick={() => setShowProjectModal(false)}
                  className="p-2 rounded-lg transition-all duration-300 hover:rotate-90 hover:bg-white/10"
                  style={{ color: currentColors.text.primary }}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6 flex-grow">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-2 opacity-60" style={{ color: currentColors.text.secondary }}>
                    {language === 'en' ? 'Description' : 'Deskripsi'}
                  </h4>
                  <p
                    className="text-sm sm:text-base leading-relaxed whitespace-pre-line"
                    style={{ color: currentColors.text.secondary }}
                  >
                    {selectedProject.description[language]}
                  </p>
                </div>

                {selectedProject.results && (
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider mb-2 opacity-60" style={{ color: currentColors.text.secondary }}>
                      {language === 'en' ? 'Key Results' : 'Hasil Utama'}
                    </h4>
                    <div
                      className="p-4 rounded-xl text-sm font-medium"
                      style={{
                        backgroundColor: currentColors.badgeBg,
                        color: currentColors.text.accent,
                        border: `1px solid ${currentColors.badgeBorder}`,
                      }}
                    >
                      🚀 {selectedProject.results[language]}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-3 opacity-60" style={{ color: currentColors.text.secondary }}>
                    {language === 'en' ? 'Technologies Used' : 'Teknologi yang Digunakan'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg shadow-sm"
                        style={{
                          backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.07)" : "rgba(0, 0, 0, 0.07)",
                          color: currentColors.text.primary,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t flex flex-wrap gap-3" style={{ borderColor: currentColors.border }}>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[140px] h-11 px-5 rounded-xl font-bold text-sm text-center transition-all duration-300 hover:scale-[1.03] active:scale-95 inline-flex items-center justify-center gap-2 shadow-md"
                    style={{
                      background: currentColors.gradient.primary,
                      color: currentColors.text.onPrimary,
                    }}
                  >
                    <ExternalLink size={16} />
                    <span>{language === 'en' ? 'Try Live Demo' : 'Coba Demo Langsung'}</span>
                  </a>
                )}
                {selectedProject.link && selectedProject.link !== "#" && (
                   <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[140px] h-11 px-5 rounded-xl font-bold text-sm text-center transition-all duration-300 hover:scale-[1.03] active:scale-95 inline-flex items-center justify-center gap-2 border shadow-sm"
                    style={{
                      borderColor: currentColors.border,
                      color: currentColors.text.primary,
                      backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.04)",
                    }}
                  >
                    <Github size={16} />
                    <span>{language === 'en' ? 'Source Code' : 'Kode Sumber'}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CV Modal */}
      {showCVModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 backdrop-blur-md transition-all duration-300 fade-in"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.85)" }}
          onClick={() => setShowCVModal(false)}
        >
          <div
            className="relative w-full max-w-xl rounded-[2.5rem] overflow-hidden shadow-2xl border transition-all duration-500 scale-in"
            style={{
              backgroundColor: currentColors.cardSolid,
              borderColor: currentColors.border,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between border-b" style={{ borderColor: currentColors.border }}>
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
                  style={{
                    background: currentColors.gradient.primary,
                    color: currentColors.text.onPrimary,
                  }}
                >
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black tracking-tighter" style={{ color: currentColors.text.primary }}>
                    {t('cv.modal.title')}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-widest opacity-60" style={{ color: currentColors.text.secondary }}>
                    {language === "en" ? "Professional Resume" : "Resume Profesional"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowCVModal(false)}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:bg-white/10 hover:rotate-90"
                style={{ color: currentColors.text.primary }}
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative z-10 p-6 sm:p-8">
              <div
                className="p-8 rounded-[2rem] text-center border-2 border-dashed transition-all group"
                style={{
                  backgroundColor: isDarkMode ? "rgba(8, 12, 16, 0.55)" : "rgba(245, 248, 250, 0.88)",
                  borderColor: currentColors.border,
                }}
              >
                <div className="mb-6 relative inline-block">
                   <div
                     className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl flex items-center justify-center border group-hover:scale-110 transition-transform duration-500"
                     style={{
                       backgroundColor: currentColors.badgeBg,
                       borderColor: currentColors.badgeBorder,
                       color: currentColors.text.accent,
                     }}
                   >
                      <FileText size={48} />
                   </div>
                </div>

                <h4 className="text-lg font-black mb-2" style={{ color: currentColors.text.primary }}>
                   Aji_Mukti_Laksono_CV.pdf
                </h4>
                
                <div className="grid grid-cols-3 gap-2 mb-8">
                   {[
                     { label: t('cv.modal.info.format'), value: "PDF", icon: <Globe size={14}/> },
                     { label: t('cv.modal.info.size'), value: "2.5 MB", icon: <Layers size={14}/> },
                     { label: t('cv.modal.info.updated'), value: "2025", icon: <Calendar size={14}/> }
                   ].map((item, idx) => (
                     <div key={idx} className="p-3 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                        <div className="flex items-center justify-center gap-1.5 mb-1 opacity-50" style={{ color: currentColors.text.secondary }}>
                           {item.icon}
                           <span className="text-[10px] font-black uppercase tracking-tighter">{item.label}</span>
                        </div>
                        <p className="text-xs font-black" style={{ color: currentColors.text.primary }}>{item.value}</p>
                     </div>
                   ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      const cvUrl = "https://drive.google.com/file/d/YOUR_FILE_ID/view";
                      window.open(cvUrl, "_blank");
                    }}
                    className="flex-1 h-12 px-6 rounded-xl font-bold text-sm transition-all hover:scale-[1.03] active:scale-95 inline-flex items-center justify-center gap-2 border shadow-sm"
                    style={{
                      borderColor: currentColors.border,
                      backgroundColor: isDarkMode ? "rgba(255,255,255,0.05)" : "white",
                      color: currentColors.text.primary
                    }}
                  >
                    <Eye size={17} />
                    <span>{language === 'en' ? 'View Online' : 'Lihat Online'}</span>
                  </button>

                  <button
                    onClick={handleDownloadCV}
                    disabled={isCVLoading}
                    className="flex-1 shimmer-effect h-12 px-6 rounded-xl font-bold text-sm transition-all hover:scale-[1.03] active:scale-95 inline-flex items-center justify-center gap-2 shadow-md"
                    style={{
                      background: currentColors.gradient.primary,
                      color: currentColors.text.onPrimary,
                    }}
                  >
                    {isCVLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <Download size={17} />
                        <span>{t('cv.modal.buttons.download')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              
              <p className="mt-6 text-center text-[11px] font-bold opacity-40 px-8" style={{ color: currentColors.text.secondary }}>
                {t('cv.modal.description')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Detail Modal */}
      {showCertModal && selectedCert && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 backdrop-blur-md transition-all duration-300 fade-in"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.85)" }}
          onClick={() => setShowCertModal(false)}
        >
          <div
            className="relative w-full max-w-6xl max-h-[95vh] rounded-[32px] overflow-hidden flex flex-col shadow-2xl border transition-all duration-500 scale-in"
            style={{
              backgroundColor: currentColors.cardSolid,
              borderColor: currentColors.border,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between backdrop-blur-md bg-white/5 border-b" style={{ borderColor: currentColors.border }}>
              <div className="flex items-center gap-6">
                <div
                  className="hidden sm:flex w-16 h-16 rounded-2xl items-center justify-center shadow-lg transform -rotate-3"
                  style={{
                    background: currentColors.gradient.primary,
                    color: currentColors.text.onPrimary,
                  }}
                >
                  <Award size={32} />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: currentColors.text.primary }}>
                     {selectedCert.name[language]}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 opacity-70" style={{ color: currentColors.text.secondary }}>
                    <span className="text-sm font-medium">{selectedCert.issuer}</span>
                    <span className="w-1 h-1 rounded-full bg-current"></span>
                    <span className="text-sm">{selectedCert.year}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowCertModal(false)}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/20 hover:rotate-90 transition-all duration-500 border border-white/10"
              >
                <X size={24} style={{ color: currentColors.text.primary }} />
              </button>
            </div>

            {/* Modal Image Gallery */}
            {(() => {
              const pages = selectedCert.pages && selectedCert.pages.length > 0 ? selectedCert.pages : [selectedCert.icon];
              const currentImg = pages[activeCertPageIndex] || pages[0];
              const pageTitles = {
                0: language === 'en' ? 'Main Certificate' : 'Sertifikat Utama',
                1: language === 'en' ? 'Certificate Detail & Verification' : 'Penjelasan & Detail Sertifikat',
                2: language === 'en' ? 'Competency & Syllabus' : 'Kurikulum & Daftar Kompetensi'
              };

              return (
                <div className="relative z-10 flex-1 overflow-y-auto flex flex-col items-center justify-start p-4 sm:p-6 bg-[#080C10]/85">
                  {/* Interactive Slider Container */}
                  <div className="relative w-full max-w-5xl flex items-center justify-center group/slider mb-3">
                    {pages.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveCertPageIndex((prev) => (prev > 0 ? prev - 1 : pages.length - 1));
                        }}
                        className="absolute left-2 sm:left-4 z-30 p-3 rounded-full bg-black/75 hover:bg-[#1F3A4D] text-white backdrop-blur-md border border-white/20 transition-all shadow-2xl hover:scale-110"
                        title={language === 'en' ? 'Previous Page' : 'Halaman Sebelumnya'}
                      >
                        <ChevronLeft size={24} />
                      </button>
                    )}

                    <div className="relative flex flex-col items-center justify-center max-w-full">
                      <img
                        src={currentImg}
                        alt={`${selectedCert.name[language]} - Page ${activeCertPageIndex + 1}`}
                        className="max-w-full w-auto max-h-[58vh] sm:max-h-[62vh] object-contain rounded-xl shadow-2xl border border-white/20 cursor-pointer hover:opacity-95 transition-all"
                        onClick={() => setZoomedImage(currentImg)}
                      />
                      {/* Zoom hint button */}
                      <button
                        onClick={() => setZoomedImage(currentImg)}
                        className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#98BDD4]/15 hover:bg-[#98BDD4]/30 text-[#DCE7EE] border border-[#98BDD4]/35 text-xs font-semibold transition-all shadow-md"
                      >
                        <Maximize2 size={13} />
                        <span>{language === 'en' ? 'Click for Fullscreen View' : 'Klik untuk Tampilan Penuh'}</span>
                      </button>
                    </div>

                    {pages.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveCertPageIndex((prev) => (prev < pages.length - 1 ? prev + 1 : 0));
                        }}
                        className="absolute right-2 sm:right-4 z-30 p-3 rounded-full bg-black/75 hover:bg-[#1F3A4D] text-white backdrop-blur-md border border-white/20 transition-all shadow-2xl hover:scale-110"
                        title={language === 'en' ? 'Next Page' : 'Halaman Selanjutnya'}
                      >
                        <ChevronRight size={24} />
                      </button>
                    )}
                  </div>

                  {/* Page Title Badge */}
                  {pages.length > 1 && (
                    <div className="mb-3 px-4 py-1.5 rounded-full bg-[#0F171F]/90 border border-[#98BDD4]/30 text-xs text-white flex items-center gap-2 shadow-lg backdrop-blur-md">
                      <span className="font-bold text-[#98BDD4]">
                        📄 {language === 'en' ? 'Page' : 'Halaman'} {activeCertPageIndex + 1} / {pages.length}
                      </span>
                      <span className="opacity-40">•</span>
                      <span className="font-semibold opacity-95 text-slate-200">
                        {pageTitles[activeCertPageIndex] || ''}
                      </span>
                    </div>
                  )}

                  {/* Thumbnails Navigation Bar if Multi-Page */}
                  {pages.length > 1 && (
                    <div className="flex items-center gap-3 mb-4 bg-black/50 p-2 rounded-2xl border border-white/10 backdrop-blur-md">
                      {pages.map((pg, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveCertPageIndex(idx)}
                          className={`relative rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                            activeCertPageIndex === idx
                              ? "border-[#98BDD4] scale-105 shadow-lg shadow-[#98BDD4]/20 ring-2 ring-[#98BDD4]/40"
                              : "border-transparent opacity-60 hover:opacity-100"
                          }`}
                        >
                          <img src={pg} alt={`Thumbnail ${idx + 1}`} className="w-16 h-12 object-cover" />
                          <span className="absolute bottom-0 right-0 bg-black/80 text-[10px] text-white px-1 font-bold rounded-tl">
                            {idx + 1}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Certificate Description in Modal */}
                  {selectedCert.description && (
                    <div 
                      className="w-full max-w-3xl p-4 sm:p-5 rounded-2xl backdrop-blur-md border text-center"
                      style={{
                        backgroundColor: isDarkMode ? "rgba(15, 23, 31, 0.78)" : "rgba(255, 255, 255, 0.92)",
                        borderColor: currentColors.border,
                      }}
                    >
                      <p
                        className="text-xs font-bold uppercase tracking-wider mb-1"
                        style={{ color: currentColors.text.accent }}
                      >
                        {language === 'en' ? 'Certificate Overview' : 'Penjelasan Sertifikat'}
                      </p>
                      <p className="text-xs sm:text-sm leading-relaxed" style={{ color: currentColors.text.primary }}>
                        {selectedCert.description[language]}
                      </p>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Modal Footer */}
            <div className="relative z-10 p-6 sm:p-8 backdrop-blur-md bg-white/5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-8 min-w-0">
                <div className="min-w-0">
                   <p className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-50" style={{ color: currentColors.text.secondary }}>
                    {t("certifications.credential")}
                  </p>
                  <p className="font-mono text-sm sm:text-base font-black break-all" style={{ color: currentColors.text.accent }}>
                    {selectedCert.credential || t("certifications.verified")}
                  </p>
                </div>
                {selectedCert.level && (
                  <div className="space-y-1">
                     <p className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-50" style={{ color: currentColors.text.secondary }}>
                      Level
                    </p>
                    <div className="flex items-center gap-2">
                      <Star size={16} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-lg font-bold" style={{ color: currentColors.text.primary }}>{selectedCert.level[language]}</span>
                    </div>
                  </div>
                )}
              </div>
              
              <button
                  onClick={() => {
                      const link = document.createElement('a');
                      if (selectedCert.pdfUrl) {
                        link.href = selectedCert.pdfUrl;
                        link.download = `${selectedCert.name[language]}.pdf`;
                      } else {
                        const pages = selectedCert.pages || [selectedCert.icon];
                        link.href = pages[activeCertPageIndex] || selectedCert.icon;
                        link.download = `${selectedCert.name[language]}_page_${activeCertPageIndex + 1}.png`;
                      }
                      link.click();
                  }}
                  className="w-full sm:w-auto flex-shrink-0 h-12 px-6 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-[1.03] active:scale-95 inline-flex items-center justify-center gap-2.5 shadow-md"
                  style={{
                    background: currentColors.gradient.primary,
                    color: currentColors.text.onPrimary,
                  }}
              >
                  <Download size={18} />
                  <span>
                    {selectedCert.pdfUrl
                      ? (language === 'en' ? 'Download Full PDF' : 'Unduh PDF Lengkap')
                      : t('certifications.download')}
                  </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Certificate Zoom Modal (Lightbox) */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center p-2 sm:p-6 bg-black/95 backdrop-blur-xl transition-all duration-300 fade-in overflow-y-auto"
          onClick={() => setZoomedImage(null)}
        >
          <div className="relative w-full flex flex-col items-center justify-center min-h-full py-10" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setZoomedImage(null)}
              className="fixed top-4 right-4 sm:top-8 sm:right-8 z-[10001] p-3 rounded-full bg-white/10 hover:bg-red-600 text-white backdrop-blur-md border border-white/20 transition-all hover:rotate-90 shadow-2xl"
              title={language === 'en' ? 'Close Fullscreen' : 'Tutup Tampilan Penuh'}
            >
              <X size={24} />
            </button>
            <img
              src={zoomedImage}
              alt="Full View Certificate"
              className="w-auto h-auto max-w-[95vw] sm:max-w-[90vw] object-contain rounded-lg shadow-2xl border border-white/20"
            />
          </div>
        </div>
      )}

      {/* Activity Documentation Photo Lightbox Modal */}
      {selectedDocPhoto && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl transition-all duration-300 fade-in"
          onClick={() => setSelectedDocPhoto(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] flex flex-col items-center justify-center scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedDocPhoto(null)}
              className="absolute -top-12 right-0 p-2.5 rounded-full bg-white/10 hover:bg-red-600 text-white backdrop-blur-md border border-white/20 transition-all hover:rotate-90 shadow-2xl"
              title={language === "en" ? "Close" : "Tutup"}
            >
              <X size={20} />
            </button>
            <img
              src={selectedDocPhoto.url || selectedDocPhoto}
              alt={selectedDocPhoto.caption?.[language] || "Dokumentasi Kegiatan"}
              className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl border border-white/20"
            />
            {selectedDocPhoto.caption && (
              <div className="mt-3 px-5 py-2.5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-white/10 text-white text-xs sm:text-sm text-center max-w-lg shadow-lg">
                {selectedDocPhoto.caption[language] || selectedDocPhoto.caption}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

