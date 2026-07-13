import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Smartphone,
  Star,
  Check,
  TrendingUp,
  MessageCircle,
  ShieldCheck,
  Clock,
  Send,
  Zap,
  Users,
  Award,
  ChevronDown,
} from "lucide-react";
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

// Component imports
import Navbar from "./components/Navbar";
import NfcShowcase from "./components/NfcShowcase";
import InteractiveDemo from "./components/InteractiveDemo";
import Products from "./components/Products";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Footer from "./components/Footer";
import NfcCard from "./components/NfcCard";
import { Link } from "lucide-react";

// Local SEO and Reputation Growth sample datasets across 6 months
const seoGrowthData = {
  restaurant: [
    { month: "Month 1", reviews: 15, rank: 14, citationScore: 35 },
    { month: "Month 2", reviews: 42, rank: 9, citationScore: 50 },
    { month: "Month 3", reviews: 88, rank: 4, citationScore: 72 },
    { month: "Month 4", reviews: 125, rank: 2, citationScore: 85 },
    { month: "Month 5", reviews: 162, rank: 1, citationScore: 94 },
    { month: "Month 6", reviews: 205, rank: 1, citationScore: 98 },
  ],
  dental: [
    { month: "Month 1", reviews: 5, rank: 18, citationScore: 20 },
    { month: "Month 2", reviews: 18, rank: 13, citationScore: 42 },
    { month: "Month 3", reviews: 40, rank: 8, citationScore: 65 },
    { month: "Month 4", reviews: 68, rank: 4, citationScore: 80 },
    { month: "Month 5", reviews: 89, rank: 2, citationScore: 92 },
    { month: "Month 6", reviews: 112, rank: 1, citationScore: 97 },
  ],
  salon: [
    { month: "Month 1", reviews: 10, rank: 12, citationScore: 30 },
    { month: "Month 2", reviews: 32, rank: 8, citationScore: 48 },
    { month: "Month 3", reviews: 64, rank: 3, citationScore: 68 },
    { month: "Month 4", reviews: 94, rank: 2, citationScore: 82 },
    { month: "Month 5", reviews: 118, rank: 1, citationScore: 90 },
    { month: "Month 6", reviews: 145, rank: 1, citationScore: 96 },
  ]
};

// Motion animation variants for scroll reveal
const revealContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const revealItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const bentoContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const bentoItemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [leadFormSubmitted, setLeadFormSubmitted] = useState(false);
  const [activeSeoIndustry, setActiveSeoIndustry] = useState<"restaurant" | "dental" | "salon">("restaurant");
  
  // Lead form inputs
  const [bName, setBName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [webUrl, setWebUrl] = useState("");

  useEffect(() => {
    // Simulate a high-fidelity page loading transition
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);


  const whyChooseData = [
    {
      title: "Encrypted Hardware Core",
      desc: "Every card, stand, and keychain features custom high-frequency NTAG213 cryptographic chips that transmit secure URLs failsafe.",
      icon: ShieldCheck,
      highlight: "NTAG213 Crypto"
    },
    {
      title: "No Third-Party Logins",
      desc: "Our redirection gateways execute natively. Customers tap to review without downloading apps or creating secondary accounts.",
      icon: Zap,
      highlight: "Direct SDK Redirect"
    },
    {
      title: "Pure Growth Focus",
      desc: "We DO NOT sell simple plastic NFC cards. We deploy comprehensive business platforms that escalate Google Local Pack rankings.",
      icon: TrendingUp,
      highlight: "Maps SEO Lift"
    },
    {
      title: "Hyper-Fast Delivery",
      desc: "Verified profiles, custom vector QR codes, and hardware structures are assembled and dispatched globally within 48 business hours.",
      icon: Clock,
      highlight: "48H Dispatch"
    },
    {
      title: "Dedicated SEO Partner",
      desc: "Every client is assigned a dedicated Local SEO growth engineer to continuously monitor map pack positions and repair citations.",
      icon: Users,
      highlight: "1-on-1 Specialist"
    },
    {
      title: "Premium Aesthetics",
      desc: "Cast from thick clear acrylics, matte polycarbonate, and brushed alloys to complement luxury reception counters and tables.",
      icon: Award,
      highlight: "Polished Alloy"
    }
  ];

  const faqData = [
    {
      q: "What is OneTapX and how does it help my business?",
      a: "OneTapX is a Business Growth Technology company that helps local businesses increase customer trust, improve online presence, generate more Google Reviews, and attract more customers. We do this through a combination of smart physical NFC products (Review Cards, Counter Stands, Menus, Keychains) and high-value digital services (Google Business Profile Setup/Optimization, Website Development, Local SEO, and Google Maps Optimization)."
    },
    {
      q: "Do your physical NFC products require a monthly subscription?",
      a: "No. All physical OneTapX hardware products (Google Review Cards, Stands, Keychains, Wi-Fi Stands, and Payment QR Stands) are available for a one-time flat purchase rate. There are no recurring monthly software licensing fees or hidden upkeep costs for standard NFC redirection."
    },
    {
      q: "Which business industries benefit most from OneTapX?",
      a: "Our primary target customers include Restaurants, Cafés, Salons, Dental Clinics, Medical Clinics, and Gyms. We also serve hotels, real estate agencies, retail stores, car detailing studios, showrooms, jewelers, interior designers, architects, and independent consultants looking to grow their local search visibility."
    },
    {
      q: "How does the customer journey work after I contact you?",
      a: "The journey is simple and results-driven: (1) You discover OneTapX. (2) Book a free Business Growth Audit. (3) We analyze your Google Business and Local SEO bottlenecks. (4) We recommend a customized solution of smart NFC hardware and digital services. (5) Products are delivered, and performance is monitored with ongoing optimization support."
    },
    {
      q: "What is the future 'OneTapX AI Review Assistant'?",
      a: "The AI Review Assistant is our upcoming web-based SaaS tool. It helps your customers write natural, high-quality, authentic review drafts based on their selected star rating, keeping them in full control of the final submission. It will also feature multi-language support, review trend analytics, and competitive business insights."
    }
  ];



  const getWhatsAppUrl = () => {
    const formattedText = `*New OneTapX Audit Inquiry* 🚀\n\n` +
      `🏢 *Business Name:* ${bName}\n` +
      `👤 *Owner Name:* ${ownerName}\n` +
      `📧 *Email:* ${email}\n` +
      `📱 *Phone:* ${phone}\n` +
      (webUrl ? `🌐 *Website:* ${webUrl}\n` : "") +
      `\nHello OneTapX, please process my free business SEO audit.`;
    
    const encodedText = encodeURIComponent(formattedText);
    return `https://wa.me/918800590572?text=${encodedText}`;
  };

  const handleLeadSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLeadFormSubmitted(true);
    
    // Attempt automatic popup redirect to WhatsApp
    const whatsappUrl = getWhatsAppUrl();
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-theme-bg relative overflow-x-hidden text-theme-text font-sans antialiased">
      
      {/* 1. LOADING REVEAL */}
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-theme-bg-ter z-50 flex flex-col items-center justify-center"
          >
            <div className="w-12 h-12 bg-theme-bg-sec border border-theme-border text-theme-text rounded-2xl flex items-center justify-center font-heading font-extrabold text-lg shadow-xl mb-4">
              OTX
            </div>
            <div className="w-32 h-1 bg-theme-bg-sec rounded-full overflow-hidden">
              <motion.div
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                className="w-1/2 h-full bg-blue-600 rounded-full relative"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Navbar */}
      <Navbar />

      {/* 2. STUNNING HERO SECTION */}
      <section className="min-h-screen pt-32 pb-24 flex items-center relative overflow-hidden bg-theme-bg">
        {/* Subtle grid background mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />
        
        {/* Glowing backdrop blobs */}
        <div className="absolute top-1/4 right-[-10%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-[-10%] w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Headline & Actions */}
            <div className="lg:col-span-7 space-y-8 text-left">
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-heading font-extrabold tracking-tight text-[#111827] dark:text-[#f3f4f6] leading-tight sm:leading-none">
                OneTapX <br />
                Business Growth <br />
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Technology</span>
              </h1>

              <p className="text-base text-theme-text-sec max-w-xl font-sans leading-relaxed">
                We help local businesses increase customer trust, improve online presence, generate more Google Reviews, and attract more customers through smart NFC products, QR solutions, Google Business optimization, professional websites, and Local SEO.
              </p>

              {/* Subheading highlights */}
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] font-mono font-bold text-neutral-500">
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-blue-500" /> MORE REVIEWS</span>
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-blue-500" /> BETTER GOOGLE RANKINGS</span>
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-blue-500" /> PREMIUM WEBSITES</span>
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-blue-500" /> LOCAL SEO</span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#contact-form"
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-bold uppercase tracking-wider rounded-full transition-all shadow-xl shadow-blue-500/10 cursor-pointer"
                >
                  Book Free Business Audit
                </a>
                <a
                  href="#showcase"
                  className="px-8 py-4 bg-theme-bg-sec border border-theme-border hover:bg-theme-bg-ter text-theme-text-sec text-xs font-mono font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer"
                >
                  Explore Hardware Array
                </a>
              </div>

            </div>

            {/* Right: Dynamic 3D Review Card Showcase Vector */}
            <div className="lg:col-span-5 relative flex justify-center items-center py-8">
              
              {/* Premium Onboarding Sleeve + Card Display Wrapper */}
              <div className="relative w-full max-w-[440px] aspect-[4/5] flex items-center justify-center">
                
                {/* 1. Quick Start Sleeve Card (Placed Behind) */}
                <div 
                  className="absolute left-4 top-0 w-64 h-[350px] bg-theme-card text-theme-text rounded-[24px] p-6 border border-theme-border flex flex-col justify-between shadow-2xl transform -rotate-6 scale-95 transition-all duration-500 hover:rotate-0 hover:scale-100 z-10"
                  style={{
                    boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.25), inset 0 1px 0 var(--glass-border)",
                  }}
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between pb-3 border-b border-theme-border">
                      <span className="text-[9px] font-mono font-extrabold tracking-[0.2em] text-theme-text-muted">
                        QUICK START
                      </span>
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                    </div>

                    {/* Steps list */}
                    <div className="space-y-4 mt-5">
                      {/* Step 1 */}
                      <div className="flex gap-3 text-left">
                        <div className="w-7 h-7 rounded-full bg-theme-bg-sec border border-theme-border flex items-center justify-center text-blue-400 shrink-0 font-bold text-xs">
                          <Smartphone className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <h4 className="text-[10px] font-mono font-bold text-theme-text uppercase tracking-wider">
                            1. Tap
                          </h4>
                          <p className="text-[10px] text-theme-text-sec font-sans mt-0.5 leading-normal">
                            Hold your NFC card near the back of your phone.
                          </p>
                        </div>
                      </div>

                      {/* Step 2 */}
                      <div className="flex gap-3 text-left">
                        <div className="w-7 h-7 rounded-full bg-theme-bg-sec border border-theme-border flex items-center justify-center text-blue-400 shrink-0 font-bold text-xs">
                          <Link className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <h4 className="text-[10px] font-mono font-bold text-theme-text uppercase tracking-wider">
                            2. Connect
                          </h4>
                          <p className="text-[10px] text-theme-text-sec font-sans mt-0.5 leading-normal">
                            Your profile or link will automatically open.
                          </p>
                        </div>
                      </div>

                      {/* Step 3 */}
                      <div className="flex gap-3 text-left">
                        <div className="w-7 h-7 rounded-full bg-theme-bg-sec border border-theme-border flex items-center justify-center text-blue-400 shrink-0 font-bold text-xs">
                          <Users className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <h4 className="text-[10px] font-mono font-bold text-theme-text uppercase tracking-wider">
                            3. Share
                          </h4>
                          <p className="text-[10px] text-theme-text-sec font-sans mt-0.5 leading-normal">
                            Tap, connect, and make an immediate impact.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer of sleeve */}
                  <div className="pt-2 border-t border-theme-border text-left">
                    <p className="text-[8px] font-mono text-theme-text-muted tracking-wider uppercase">
                      NEED HELP? SUPPORT@ONETAPX.SHOP
                    </p>
                  </div>
                </div>

                {/* 2. Authentic Matte Black NFC Card (Placed in front, layered beautifully) */}
                <motion.div 
                  initial={{ y: 20, rotate: 6 }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 6,
                    ease: "easeInOut"
                  }}
                  className="absolute right-4 bottom-4 z-20 transform rotate-12 cursor-pointer hover:rotate-6 transition-transform duration-500"
                >
                  <NfcCard 
                    width="w-64"
                    height="h-40"
                    productType="review-card"
                  />
                </motion.div>

                {/* Floating active rating count badge */}
                <div className="absolute top-[-20px] right-2 p-3 bg-theme-card border border-theme-border rounded-2xl shadow-xl flex items-center gap-2.5 z-30">
                  <div className="w-6 h-6 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center font-bold text-xs border border-emerald-500/20">✓</div>
                  <div className="text-left">
                    <span className="text-[8px] font-mono text-theme-text-muted block uppercase font-bold leading-none">NFC Redirection</span>
                    <span className="text-[10px] font-heading font-extrabold text-theme-text block mt-1">+1 Google Review</span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>



      {/* TARGET CUSTOMERS & ROADBLOCKS SECTION */}
      <section className="py-24 bg-theme-bg relative overflow-hidden border-b border-theme-border">
        {/* Subtle decorative lights */}
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Column: Target Industries */}
            <motion.div 
              variants={revealContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="lg:col-span-6 space-y-8 text-left"
            >
              <motion.div variants={revealItemVariants}>
                <span className="text-[10px] font-mono text-blue-500 font-bold uppercase tracking-wider block mb-2">
                  OUR CUSTOMERS
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-extrabold tracking-tight text-theme-text">
                  Who OneTapX Serves
                </h2>
                <p className="text-sm text-theme-text-sec font-sans leading-relaxed mt-4 max-w-xl">
                  We specialize in accelerating visibility for local businesses, converting offline foot traffic into online search reputation.
                </p>
              </motion.div>

              {/* Primary Industries */}
              <motion.div variants={revealItemVariants} className="space-y-4">
                <h4 className="text-xs font-mono font-bold text-theme-text uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  Primary Focus Industries
                </h4>
                <div className="flex flex-wrap gap-2">
                  {["Restaurants", "Cafés", "Salons & Spas", "Dental Clinics", "Medical Clinics", "Gyms"].map((item, idx) => (
                    <span 
                      key={idx} 
                      className="px-4 py-2 text-xs font-semibold bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Secondary Industries */}
              <motion.div variants={revealItemVariants} className="space-y-4 pt-4 border-t border-theme-border/50">
                <h4 className="text-xs font-mono font-bold text-theme-text-sec uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-neutral-600" />
                  Secondary Industry Verticals
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Hotels", "Real Estate Agencies", "Retail Stores", 
                    "Car Showrooms", "Car Detailing Studios", "Jewellery Stores", 
                    "Interior Designers", "Architects", "Consultants"
                  ].map((item, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1.5 text-[11px] font-medium bg-theme-bg-sec border border-theme-border text-theme-text-sec rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column: Roadblocks We Solve */}
            <motion.div 
              variants={revealContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="lg:col-span-6 space-y-8 text-left bg-theme-card/50 border border-theme-border p-8 rounded-3xl"
            >
              <motion.div variants={revealItemVariants}>
                <span className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-wider block mb-2">
                  THE ROADBLOCKS
                </span>
                <h3 className="text-2xl md:text-3xl font-heading font-extrabold tracking-tight text-theme-text">
                  Problems We Solve
                </h3>
                <p className="text-xs text-theme-text-sec font-sans mt-2">
                  Local business owners face systematic gaps that hurt growth. We replace manual friction with seamless automation.
                </p>
              </motion.div>

              <div className="space-y-4">
                {[
                  {
                    prob: "Low review volume despite great customer experience.",
                    sol: "Smart physical Google Review NFC Cards and counter Stands make rating as fast as a single phone tap."
                  },
                  {
                    prob: "Google Business Profiles are unoptimized or incomplete.",
                    sol: "End-to-end setups, citation indexing, geo-tagging, and high-growth Local SEO campaigns."
                  },
                  {
                    prob: "Outdated, slow, or completely missing websites.",
                    sol: "We design hyper-fast, bespoke React & Tailwind sites optimized for conversion and Google PageSpeed."
                  },
                  {
                    prob: "Fragmented digital presence across multiple channels.",
                    sol: "A unified, professional business growth consulting experience driving measurable local search ranking."
                  }
                ].map((item, idx) => (
                  <motion.div 
                    variants={revealItemVariants}
                    key={idx} 
                    className="flex gap-4 items-start text-left"
                  >
                    <div className="w-6 h-6 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 font-bold text-xs mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-theme-text">{item.prob}</h5>
                      <p className="text-[11px] text-theme-text-sec font-sans mt-1 leading-normal">
                        <strong className="text-blue-400 font-medium">OneTapX Solution:</strong> {item.sol}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. THREE D INTERACTIVE HARDWARE ARRAY */}
      <NfcShowcase />

      {/* 5. INTERACTIVE LIVE SIMULATOR DEMO */}
      <InteractiveDemo />

      {/* 8. PRODUCTS BENTO GALLERY */}
      <Products />

      {/* 9. SERVICES CAPABILITIES */}
      <Services />

      {/* 10. CLIENT CASE STUDIES PORTFOLIO */}
      <Portfolio />

      {/* 11. WHY CHOOSE ONETAPX (BENTO GRID) */}
      <section className="py-24 bg-theme-bg relative overflow-hidden border-t border-b border-theme-border" id="why-us">
        {/* Stage Grid Lines for architectural feeling */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-color)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />
        
        {/* Soft elegant top radial gradient for light theme depth */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
 
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-3xl mx-auto mb-16 relative z-10"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold tracking-tight text-theme-text mt-2 mb-4">
              Why Local Businesses Select OneTapX
            </h2>
            <p className="text-sm text-theme-text-sec font-sans leading-relaxed max-w-2xl mx-auto">
              We design premium enterprise systems. We do not sell cheap plastic, nor do we compromise on microchip encryptions, visual elegance, or Local SEO indexing standards.
            </p>
          </motion.div>
 
          {/* High Density Minimal Border-Grid Bento Layout */}
          <motion.div 
            variants={bentoContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-theme-border border border-theme-border rounded-2xl overflow-hidden shadow-sm relative z-10"
          >
            {whyChooseData.map((item, index) => (
              <motion.div
                key={index}
                variants={bentoItemVariants}
                className="p-6 sm:p-7 bg-theme-card text-left hover:bg-theme-bg-sec/80 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  {/* Top Row: Icon & Section Identifier */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-8 h-8 rounded-lg bg-theme-bg-sec border border-theme-border flex items-center justify-center text-theme-text group-hover:border-blue-500 group-hover:text-blue-600 transition-all shadow-sm">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[9px] text-theme-text-sec font-extrabold tracking-wider bg-theme-bg-sec border border-theme-border/50 px-2 py-0.5 rounded">
                      SYS_0{index + 1}
                    </span>
                  </div>
 
                  {/* Title */}
                  <h4 className="text-sm font-heading font-extrabold text-theme-text mb-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h4>
 
                  {/* Description */}
                  <p className="text-xs text-theme-text-sec font-sans leading-relaxed">
                    {item.desc}
                  </p>
                </div>
 
                {/* Technical Specification Footer */}
                <div className="mt-6 pt-4 border-t border-theme-border flex items-center justify-between">
                  <span className="text-[9px] font-mono text-theme-text-muted uppercase tracking-wider font-bold">
                    SYSTEM PARAMETER
                  </span>
                  <span className="text-[9px] font-mono text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 px-2.5 py-0.5 rounded transition-all group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600">
                    {item.highlight}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Interactive Recharts SEO Growth Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 bg-[#09090C]/80 border border-theme-border rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-lg backdrop-blur-md"
          >
            {/* Header Info */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-theme-border/50">
              <div className="text-left">
                <span className="text-[10px] font-mono text-blue-500 font-bold uppercase tracking-wider block mb-1">
                  LIVE DATA METRICS
                </span>
                <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-theme-text tracking-tight">
                  Local SEO & Reputation Velocity
                </h3>
                <p className="text-xs text-theme-text-sec mt-1 max-w-xl font-sans">
                  Select your industry below to visualize how continuous Google Review volume growth accelerates Google Maps Local Pack positioning over a 6-month cycle.
                </p>
              </div>
              
              {/* Industry Selector */}
              <div className="flex bg-theme-bg-sec border border-theme-border p-1 rounded-xl self-start md:self-auto shrink-0">
                {[
                  { id: "restaurant", label: "Restaurants" },
                  { id: "dental", label: "Dental Clinics" },
                  { id: "salon", label: "Salons & Spas" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSeoIndustry(tab.id as any)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      activeSeoIndustry === tab.id
                        ? "bg-blue-600 text-white shadow-md shadow-blue-500/10"
                        : "text-theme-text-sec hover:text-theme-text"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Metric Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="p-4 bg-theme-bg-sec/50 border border-theme-border/60 rounded-2xl text-left">
                <span className="text-[9px] font-mono text-theme-text-muted uppercase tracking-wider font-bold">Review Velocity</span>
                <div className="text-lg font-heading font-extrabold text-blue-500 mt-1">
                  +{activeSeoIndustry === "restaurant" ? "1,266%" : activeSeoIndustry === "dental" ? "2,140%" : "1,350%"}
                </div>
                <p className="text-[10px] text-theme-text-sec font-sans mt-0.5">Cumulative verified responses</p>
              </div>
              <div className="p-4 bg-theme-bg-sec/50 border border-theme-border/60 rounded-2xl text-left">
                <span className="text-[9px] font-mono text-theme-text-muted uppercase tracking-wider font-bold">Avg Map Ranking</span>
                <div className="text-lg font-heading font-extrabold text-purple-400 mt-1">
                  Top 1-2 Grid Spot
                </div>
                <p className="text-[10px] text-theme-text-sec font-sans mt-0.5">3-mile radius local pack presence</p>
              </div>
              <div className="p-4 bg-theme-bg-sec/50 border border-theme-border/60 rounded-2xl text-left">
                <span className="text-[9px] font-mono text-theme-text-muted uppercase tracking-wider font-bold">Citation Integrity</span>
                <div className="text-lg font-heading font-extrabold text-emerald-400 mt-1">
                  {activeSeoIndustry === "restaurant" ? "98%" : activeSeoIndustry === "dental" ? "97%" : "96%"}
                </div>
                <p className="text-[10px] text-theme-text-sec font-sans mt-0.5">Address & phone synchronization</p>
              </div>
            </div>

            {/* Chart Container */}
            <div className="h-[280px] w-full sm:h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={seoGrowthData[activeSeoIndustry]}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} opacity={0.3} />
                  <XAxis
                    dataKey="month"
                    stroke="#71717a"
                    fontSize={10}
                    fontFamily="monospace"
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    yAxisId="left"
                    stroke="#3b82f6"
                    fontSize={10}
                    fontFamily="monospace"
                    tickLine={false}
                    axisLine={false}
                    label={{ value: 'Google Reviews', angle: -90, position: 'insideLeft', offset: 5, style: { fontSize: '8px', fill: '#3b82f6', fontFamily: 'monospace' } }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    reversed
                    domain={[1, 20]}
                    stroke="#a855f7"
                    fontSize={10}
                    fontFamily="monospace"
                    tickLine={false}
                    axisLine={false}
                    label={{ value: 'Maps Ranking (#)', angle: 90, position: 'insideRight', offset: 5, style: { fontSize: '8px', fill: '#a855f7', fontFamily: 'monospace' } }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#09090b",
                      border: "1px solid #27272a",
                      borderRadius: "12px",
                      fontSize: "11px",
                      fontFamily: "monospace",
                      color: "#f4f4f5"
                    }}
                    labelStyle={{ fontWeight: "bold", color: "#3b82f6" }}
                  />
                  <Legend
                    wrapperStyle={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      paddingTop: "15px"
                    }}
                  />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="reviews"
                    name="Google Review Count"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ r: 4, strokeWidth: 1 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="rank"
                    name="Maps Pack Ranking"
                    stroke="#a855f7"
                    strokeWidth={3}
                    dot={{ r: 4, strokeWidth: 1 }}
                    activeDot={{ r: 6 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
 
        </div>
      </section>

      {/* 12. HOW IT WORKS (TIMELINE) */}
      <section className="py-24 bg-theme-bg-ter border-y border-theme-border" id="workflow">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] font-mono text-theme-text-muted uppercase tracking-widest font-bold">Standard Operations</span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold tracking-tight text-theme-text mt-2 mb-6">
              Your Step-by-Step Path to Visibility
            </h2>
          </div>

          {/* Visual Timeline Row */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            
            {/* Timeline connectors */}
            <div className="hidden md:block absolute top-[24px] left-[10%] right-[10%] h-0.5 bg-theme-border z-0" />

            {[
              { id: "01", step: "Launch Audit", text: "Submit your business coordinates to receive a detailed SEO performance report." },
              { id: "02", step: "Analysis", text: "We identify citation errors, keyword gaps, and map pack visibility opportunities." },
              { id: "03", step: "Choose Package", text: "Select your smart hardware array volumes and ongoing keyword optimization campaigns." },
              { id: "04", step: "Implementation", text: "We dispatch custom configured hardware and claim local pack profiles in 48 hours." },
              { id: "05", step: "Growth", text: "Watch your organic ratings soar, Google Map visibility climb, and customer leads escalate." }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center relative z-10">
                <div className="w-12 h-12 rounded-full bg-theme-card border border-blue-500 text-blue-500 flex items-center justify-center font-heading font-extrabold text-sm shadow">
                  {step.id}
                </div>
                <h4 className="text-sm font-heading font-extrabold text-theme-text mt-4 mb-2">
                  {step.step}
                </h4>
                <p className="text-xs text-theme-text-sec font-sans leading-relaxed px-4">
                  {step.text}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>



      {/* 14. MODERN FAQ ACCORDION */}
      <section className="py-24 bg-theme-bg-ter border-y border-theme-border" id="faq">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] font-mono text-theme-text-muted uppercase tracking-widest font-bold">Frequently Asked Ledger</span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold tracking-tight text-theme-text mt-2 mb-6">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, i) => {
              const isOpen = activeFaq === i;
              return (
                <div
                  key={i}
                  className="bg-theme-card rounded-2xl border border-theme-border overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : i)}
                    className="w-full p-5 sm:p-6 text-left flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                  >
                    <h4 className="text-sm font-heading font-bold text-theme-text">{faq.q}</h4>
                    <ChevronDown className={`w-4 h-4 text-theme-text-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="p-5 sm:p-6 pt-0 text-xs text-theme-text-sec font-sans leading-relaxed border-t border-theme-border">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 15. FINAL CTA FORM AND WHATSAPP */}
      <section className="py-24 bg-theme-bg relative overflow-hidden" id="contact-form">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column (5 cols) */}
            <div className="lg:col-span-5 text-left space-y-6">
              <span className="text-[10px] font-mono text-blue-500 font-bold uppercase tracking-wider block">
                Begin Scale Progression
              </span>
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold tracking-tight text-theme-text leading-tight">
                Ready to Grow Your Business?
              </h2>
              <p className="text-sm text-theme-text-sec font-sans leading-relaxed">
                Log your local business parameters below to receive a free 1-on-1 localized audit consultation. Our SEO specialists will build a customized search keyword map for your area.
              </p>


            </div>

            {/* Right Column Lead Form (7 cols) */}
            <div className="lg:col-span-7">
              <div className="bg-theme-card rounded-3xl border border-theme-border p-6 sm:p-10 text-left">
                
                <AnimatePresence mode="wait">
                  {!leadFormSubmitted ? (
                    <motion.form
                      key="form"
                      onSubmit={handleLeadSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="text-[10px] font-mono font-bold uppercase text-theme-text-muted block mb-1.5">Business Name</label>
                          <input
                            type="text"
                            required
                            value={bName}
                            onChange={e => setBName(e.target.value)}
                            placeholder="e.g. Bella Roma Italian Trattoria"
                            className="w-full px-4 py-3 bg-theme-bg-sec border border-theme-border rounded-xl text-xs focus:outline-none focus:border-blue-500 text-theme-text"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono font-bold uppercase text-theme-text-muted block mb-1.5">Owner / Contact Name</label>
                          <input
                            type="text"
                            required
                            value={ownerName}
                            onChange={e => setOwnerName(e.target.value)}
                            placeholder="e.g. Marcus Aurelius"
                            className="w-full px-4 py-3 bg-theme-bg-sec border border-theme-border rounded-xl text-xs focus:outline-none focus:border-blue-500 text-theme-text"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="text-[10px] font-mono font-bold uppercase text-theme-text-muted block mb-1.5">Business Email</label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="e.g. name@company.com"
                            className="w-full px-4 py-3 bg-theme-bg-sec border border-theme-border rounded-xl text-xs focus:outline-none focus:border-blue-500 text-theme-text"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono font-bold uppercase text-theme-text-muted block mb-1.5">Mobile Phone</label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={e => setPhone(e.target.value)}
                            placeholder="e.g. +1 (555) 234-5678"
                            className="w-full px-4 py-3 bg-theme-bg-sec border border-theme-border rounded-xl text-xs focus:outline-none focus:border-blue-500 text-theme-text"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase text-theme-text-muted block mb-1.5">Website URL (Optional)</label>
                        <input
                          type="url"
                          value={webUrl}
                          onChange={e => setWebUrl(e.target.value)}
                          placeholder="e.g. https://bella-roma.com"
                          className="w-full px-4 py-3 bg-theme-bg-sec border border-theme-border rounded-xl text-xs focus:outline-none focus:border-blue-500 text-theme-text"
                        />
                      </div>

                      <div className="pt-4">
                        <button
                          type="submit"
                          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-4 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer shadow-lg hover:scale-[1.01]"
                        >
                          Submit Free Audit Inquiry
                        </button>
                      </div>

                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-10 space-y-5"
                    >
                      <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto shadow-md">
                        <Check className="w-6 h-6 font-bold" />
                      </div>
                      <h4 className="text-xl font-heading font-extrabold text-theme-text">
                        Inquiry Submitted Successfully!
                      </h4>
                      <p className="text-xs text-theme-text-sec max-w-md mx-auto font-sans leading-relaxed">
                        We have prepared your lead details. To receive your free localized SEO audit instantly on your phone, click the button below to send this directly to us on WhatsApp:
                      </p>
                      
                      <div className="pt-2">
                        <a
                          href={getWhatsAppUrl()}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white rounded-2xl w-full text-xs font-mono font-bold uppercase tracking-wider cursor-pointer shadow-lg shadow-emerald-500/20 hover:scale-[1.01] transition-all"
                        >
                          <MessageCircle className="w-5 h-5 fill-white/10 text-white" />
                          Send Details to WhatsApp Now
                        </a>
                      </div>

                      <button
                        onClick={() => {
                          setLeadFormSubmitted(false);
                          setBName("");
                          setOwnerName("");
                          setEmail("");
                          setPhone("");
                          setWebUrl("");
                        }}
                        className="text-[10px] font-mono font-bold uppercase tracking-wider text-theme-text-muted hover:text-theme-text cursor-pointer pt-4 block mx-auto hover:underline"
                      >
                        ← Reset and submit another request
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 16. SLEEK FOOTER */}
      <Footer />

    </div>
  );
}
