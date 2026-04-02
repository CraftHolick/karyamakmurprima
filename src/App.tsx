import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import logoKmp from "./Asset/logo-kmp.png";
import logo from "./Asset/Gelo.png";
import {
  Menu,
  X,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Settings,
  Zap,
  Droplets,
  Wind,
  ShieldCheck,
  Factory,
  Truck,
  Wrench,
  CheckCircle2,
  ArrowUpRight,
  Globe,
  Award,
  Users,
} from "lucide-react";
import { cn } from "./lib/utils";
import ServiceDetail from "./src/pages/ServiceDetail";
import Catalog from "./src/pages/Catalog";
import ProductDetail from "./src/pages/ProductDetail";
import BlogList from "./src/pages/BlogList";
import BlogDetail from "./src/pages/BlogDetail";
import { services } from "./src/data/services";
import { products as allProducts } from "./src/data/products";
import { blogPosts } from "./src/data/blog";
import Quotation from "./src/pages/Quotation";

// --- Components ---
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/#about" },
    { name: "Products", href: "/#products" },
    { name: "Services", href: "/#services" },
    { name: "Projects", href: "/#projects" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
          isScrolled
            ? "bg-white/90 backdrop-blur-md border-b border-slate-200 py-3 shadow-sm"
            : "bg-transparent",
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={logoKmp}
              alt="Logo"
              className="h-30 w-auto object-contain"
            />
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium hover:text-brand-blue transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-industrial-black text-white px-5 py-2 text-sm font-medium hover:bg-brand-blue transition-all">
              Get Quote
            </button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/45 z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -30, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed top-4 left-4 h-[calc(100dvh-2rem)] w-[270px] bg-white rounded-[28px] shadow-2xl z-[60] md:hidden overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-slate-100">
                <img
                  src={logoKmp}
                  alt="Logo"
                  className="h-25 w-auto object-contain"
                />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="flex-1 bg-white px-4 py-4 overflow-y-auto">
                <div className="flex flex-col gap-2">
                  {navLinks.map((link, i) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "px-5 py-4 rounded-2xl text-base font-medium transition-all",
                        i === 0
                          ? "bg-slate-100 text-industrial-black"
                          : "text-slate-600 hover:bg-slate-50 hover:text-brand-blue",
                      )}
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-white border-t border-slate-100">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm font-semibold text-slate-700 leading-relaxed mb-4">
                    Butuh penawaran untuk solusi MEP dan industrial supply?
                  </p>
                  <button className="w-full bg-industrial-black text-white py-3 rounded-xl font-medium hover:bg-brand-blue transition-all">
                    Get Quote
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50">
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Decorative Elements */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-brand-lavender/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-wider mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue"></span>
            </span>
            Industrial Engineering Excellence
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6">
            Solusi <span className="text-brand-blue">MEP</span> dan Industrial
            Supply yang Andal
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
            Mitra strategis untuk Mechanical, Electrical, Plumbing, fabrikasi,
            dan maintenance. Kami memastikan operasional industri Anda berjalan
            tanpa hambatan dengan standar engineering tertinggi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/6287775566027?text=Halo%20saya%20ingin%20konsultasi%20tentang%20layanan%20MEP"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-industrial-black text-white px-8 py-4 font-bold flex items-center justify-center gap-2 hover:bg-brand-blue transition-all group"
            >
              Hubungi Kami
              <ChevronRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>

            <a
              href="/#services"
              className="border border-slate-300 bg-white text-industrial-black px-8 py-4 font-bold hover:bg-slate-50 transition-all flex items-center justify-center"
            >
              Lihat Layanan
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8 border-t border-slate-200 pt-8">
            <div>
              <div className="text-2xl font-bold">15+</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                Tahun Pengalaman
              </div>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <div className="text-2xl font-bold">200+</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                Proyek Selesai
              </div>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <div className="text-2xl font-bold">50+</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                Klien Industri
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000"
              alt="Industrial Engineering"
              className="w-full h-[600px] object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-industrial-black/60 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="glass-card p-6 rounded-xl">
                <div className="flex items-center gap-4 mb-2">
                  <div className="p-2 bg-brand-blue/10 rounded-lg text-brand-blue">
                    <ShieldCheck size={24} />
                  </div>
                  <div className="font-bold">Standar Kualitas Premium</div>
                </div>
                <p className="text-sm text-slate-600">
                  Setiap solusi kami dirancang untuk meminimalkan downtime dan
                  memaksimalkan efisiensi energi.
                </p>
              </div>
            </div>
          </div>

          {/* Floating Element */}
          <div className="absolute -top-6 -right-6 z-20 bg-white p-4 shadow-xl rounded-lg border border-slate-100 animate-bounce-slow">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-bold uppercase tracking-tighter">
                  Safety First
                </div>
                <div className="text-sm font-bold">Zero Accident Policy</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white scroll-mt-70">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=500"
                alt="Factory"
                className="rounded-2xl h-64 w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=500"
                alt="Engineering"
                className="rounded-2xl h-64 w-full object-cover mt-8"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="text-brand-blue font-bold text-sm uppercase tracking-widest mb-4">
              Tentang Perusahaan
            </div>
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Membangun Masa Depan Industri Indonesia Melalui Engineering
              Presisi
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              PT Karya Makmur Prima adalah perusahaan yang berdedikasi untuk
              memberikan solusi teknis terintegrasi di sektor industri. Kami
              menggabungkan keahlian teknis dengan manajemen proyek yang efisien
              untuk mendukung pertumbuhan bisnis klien kami.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Kami bangga dengan komitmen kami terhadap kolaborasi usaha lokal
              Indonesia, standar keselamatan kerja yang ketat, dan kualitas
              layanan yang tidak kenal kompromi. Fokus kami adalah menjadi mitra
              jangka panjang yang dapat diandalkan.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: <Award className="text-brand-blue" />,
                  title: "Standar Engineering",
                  desc: "Mengikuti regulasi internasional & nasional.",
                },
                {
                  icon: <Users className="text-brand-blue" />,
                  title: "Kolaborasi Lokal",
                  desc: "Mendukung ekosistem industri Indonesia.",
                },
                {
                  icon: <ShieldCheck className="text-brand-blue" />,
                  title: "Keselamatan Kerja",
                  desc: "Prioritas utama di setiap lokasi proyek.",
                },
                {
                  icon: <Globe className="text-brand-blue" />,
                  title: "Solusi Terintegrasi",
                  desc: "Dari supply hingga maintenance berkala.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <div className="font-bold text-sm mb-1">{item.title}</div>
                    <div className="text-xs text-slate-500 leading-relaxed">
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const VisionMission = () => {
  return (
    <section className="py-24 bg-industrial-black text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/20 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 border border-white/10 bg-white/5 backdrop-blur-sm rounded-2xl"
          >
            <div className="w-12 h-12 bg-brand-blue rounded-lg flex items-center justify-center mb-6">
              <Zap size={24} />
            </div>
            <h3 className="text-3xl font-bold mb-6">Visi Kami</h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              Menjadi perusahaan penyedia solusi MEP dan industrial supply
              terkemuka di Indonesia yang dikenal karena inovasi, keandalan, dan
              kontribusi positif terhadap efisiensi operasional klien.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-10 border border-white/10 bg-white/5 backdrop-blur-sm rounded-2xl"
          >
            <div className="w-12 h-12 bg-brand-lavender rounded-lg flex items-center justify-center mb-6">
              <Settings size={24} />
            </div>
            <h3 className="text-3xl font-bold mb-6">Misi Kami</h3>
            <ul className="space-y-4 text-slate-400">
              <li className="flex gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-lavender shrink-0" />
                <span>
                  Memberikan layanan engineering berkualitas tinggi dengan
                  standar keselamatan kerja terbaik.
                </span>
              </li>
              <li className="flex gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-lavender shrink-0" />
                <span>
                  Menyediakan produk industrial supply yang andal dan efisien
                  untuk kebutuhan manufaktur.
                </span>
              </li>
              <li className="flex gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-lavender shrink-0" />
                <span>
                  Membangun kemitraan strategis yang berkelanjutan berdasarkan
                  kepercayaan dan hasil nyata.
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Products = () => {
  const products = allProducts.slice(0, 4);

  return (
    <section id="products" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-brand-blue font-bold text-sm uppercase tracking-widest mb-4">
              Katalog Produk
            </div>
            <h2 className="text-4xl font-bold">
              Industrial Supply Berkualitas
            </h2>
          </div>
          <Link
            to="/products"
            className="text-industrial-black font-bold flex items-center gap-2 hover:text-brand-blue transition-colors"
          >
            Lihat Semua Produk <ArrowUpRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 group"
            >
              <Link to={`/product/${product.id}`}>
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-bold mb-4 group-hover:text-brand-blue transition-colors">
                    {product.name}
                  </h4>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 transition-colors duration-200 group-hover:text-brand-blue active:text-brand-blue">
                    <span>Detail Produk</span>
                    <ChevronRight
                      size={12}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 active:translate-x-0.5"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-brand-blue font-bold text-sm uppercase tracking-widest mb-4">
            Layanan Kami
          </div>
          <h2 className="text-4xl font-bold mb-6">
            Solusi Engineering Terintegrasi
          </h2>
          <p className="text-slate-500">
            Kami menyediakan spektrum layanan lengkap untuk mendukung
            infrastruktur dan operasional fasilitas industri Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="p-8 border border-slate-100 rounded-2xl hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-blue/5 transition-all group"
            >
              <div className="text-brand-blue mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              <h4 className="text-xl font-bold mb-3">{service.title}</h4>

              <p className="text-sm text-slate-500 leading-relaxed mb-6">
                {service.desc}
              </p>

              <Link
                to={`/services/${service.id}`}
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-400 hover:text-brand-blue transition-colors"
              >
                Selengkapnya
                <ChevronRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      client: "Orang Tua Group",
      project: "MEP Installation & Maintenance",
      image:
        "https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?auto=format&fit=crop&q=80&w=600",
    },
    {
      client: "PT Samudera Indonesia",
      project: "Industrial Supply & Fabrication",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600",
    },
    {
      client: "Naisho",
      project: "Electrical System Upgrade",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600",
    },
    {
      client: "Indofood",
      project: "HVAC System Maintenance",
      image:
        "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=600",
    },
    {
      client: "Mayora",
      project: "Boiler Installation",
      image:
        "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=600",
    },
    {
      client: "Unilever",
      project: "Plumbing Infrastructure",
      image:
        "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=600",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 bg-industrial-black text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-brand-lavender font-bold text-sm uppercase tracking-widest mb-4">
              Portofolio
            </div>
            <h2 className="text-4xl font-bold">Proyek & Klien Terpercaya</h2>
          </div>
          <p className="text-slate-400 max-w-md">
            Kepercayaan dari pemimpin industri adalah bukti nyata kualitas dan
            dedikasi tim kami dalam setiap pengerjaan.
          </p>
        </div>

        <div className="relative">
          <motion.div
            drag="x"
            dragConstraints={{ right: 0, left: -1200 }}
            className="flex gap-8 cursor-grab active:cursor-grabbing"
          >
            {projects.map((project, i) => (
              <motion.div
                key={i}
                className="min-w-[350px] md:min-w-[400px] group relative h-[450px] overflow-hidden rounded-2xl shrink-0"
              >
                <img
                  src={project.image}
                  alt={project.client}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-industrial-black via-industrial-black/20 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="text-brand-lavender text-xs font-bold uppercase tracking-widest mb-2">
                    {project.client}
                  </div>
                  <h4 className="text-2xl font-bold mb-4">{project.project}</h4>
                  <button className="w-10 h-10 rounded-full bg-white text-industrial-black flex items-center justify-center translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <ArrowUpRight size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 flex items-center gap-4 text-xs text-slate-500 font-bold uppercase tracking-widest">
            <div className="w-12 h-[1px] bg-slate-700" />
            Geser untuk melihat lebih banyak proyek
          </div>
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-brand-blue font-bold text-sm uppercase tracking-widest mb-4">
              Keunggulan Kami
            </div>
            <h2 className="text-4xl font-bold mb-8">
              Mengapa Memilih PT Karya Makmur Prima?
            </h2>

            <div className="space-y-8">
              {[
                {
                  title: "Tim Teknis Berpengalaman",
                  desc: "Didukung oleh engineer dan teknisi bersertifikasi dengan jam terbang tinggi di berbagai sektor industri.",
                },
                {
                  title: "Standar Engineering Internasional",
                  desc: "Setiap instalasi dan produk kami memenuhi standar kualitas dan keamanan yang ketat.",
                },
                {
                  title: "Respon Cepat & Handal",
                  desc: "Kami memahami urgensi industri. Tim support kami siap memberikan solusi cepat untuk meminimalkan downtime.",
                },
                {
                  title: "Efisiensi Biaya & Energi",
                  desc: "Solusi kami dirancang tidak hanya untuk performa, tapi juga untuk efisiensi operasional jangka panjang.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center font-display font-bold text-brand-blue">
                    0{i + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-slate-100 rounded-3xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800"
                alt="Industrial Team"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-blue/10 mix-blend-multiply" />
            </div>

            <div className="absolute -bottom-10 -left-10 bg-industrial-black text-white p-10 rounded-2xl shadow-2xl max-w-xs hidden lg:block">
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-sm text-slate-400 font-medium leading-relaxed">
                Tingkat kepuasan klien B2B kami dalam pengerjaan proyek MEP dan
                maintenance.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactCTA = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="grid md:grid-cols-2">
            <div className="p-12 md:p-16">
              <h2 className="text-3xl font-bold mb-6">
                Siap Mengoptimalkan Operasional Anda?
              </h2>
              <p className="text-slate-500 mb-10">
                Konsultasikan kebutuhan MEP, fabrikasi, atau industrial supply
                Anda dengan tim ahli kami. Kami siap memberikan penawaran
                terbaik.
              </p>
              <div className="space-y-4">
                <Link
                  to="/quotation"
                  className="block w-full bg-industrial-black text-white py-4 font-bold hover:bg-brand-blue transition-all text-center"
                >
                  Request Quotation
                </Link>
                <button className="w-full border border-slate-200 py-4 font-bold hover:bg-slate-50 transition-all">
                  Jadwalkan Konsultasi
                </button>
              </div>
            </div>
            <div className="bg-industrial-black p-12 md:p-16 text-white flex flex-col justify-center">
              <h3 className="text-xl font-bold mb-8">Informasi Kontak</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="text-brand-lavender shrink-0" size={20} />
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">
                      Email
                    </div>
                    <div className="font-medium">
                      info@karyamakmurprima.co.id
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-brand-lavender shrink-0" size={20} />
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">
                      Telepon
                    </div>
                    <div className="font-medium">+62 (21) 555-0123</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="text-brand-lavender shrink-0" size={20} />
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">
                      Kantor
                    </div>
                    <div className="font-medium">
                      Kawasan Industri Jababeka, Cikarang, Bekasi, Jawa Barat
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      // Simulate sending PDF
      console.log(`Sending Company Profile PDF to ${email}`);
    }
  };
  return (
    <footer className="bg-white pt-12 pb-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-11 mb-16">
          <div className="col-span-1">
            <div className="flex flex-col items-start text-left">
              <div className="flex items-start gap-1 ">
                <img
                  src={logo}
                  alt="Logo"
                  className="h-32 w-auto object-contain  -mt-7 "
                />
              </div>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-6">
              Solusi terpercaya untuk Mechanical, Electrical, Plumbing, dan
              Industrial Supply di Indonesia. Berkomitmen pada kualitas dan
              keselamatan.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">
              Navigasi
            </h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li>
                <a href="#" className="hover:text-brand-blue transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-brand-blue transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="hover:text-brand-blue transition-colors"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-brand-blue transition-colors"
                >
                  Services
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">
              Layanan
            </h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li>
                <a href="#" className="hover:text-brand-blue transition-colors">
                  MEP Installation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-blue transition-colors">
                  Industrial Fabrication
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-blue transition-colors">
                  General Supply
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-blue transition-colors">
                  Maintenance Service
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">
              Newsletter
            </h4>
            <p className="text-sm text-slate-500 mb-4">
              Dapatkan update terbaru mengenai solusi industri.
            </p>
            {isSubscribed ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-50 p-4 rounded-xl border border-green-100"
              >
                <div className="flex items-center gap-2 text-green-600 font-bold text-xs mb-1">
                  <CheckCircle2 size={16} /> Berhasil Berlangganan!
                </div>
                <p className="text-[10px] text-green-700 leading-tight">
                  Company Profile PDF telah dikirimkan ke email Anda. Silakan
                  periksa kotak masuk Anda.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  required
                  type="email"
                  placeholder="Email Anda"
                  className="bg-slate-50 border border-slate-200 px-4 py-2 text-sm w-full focus:outline-none focus:border-brand-blue"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="bg-industrial-black text-white px-4 py-2 text-sm font-bold hover:bg-brand-blue transition-colors"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium">
          <div>© 2026 PT Karya Makmur Prima. All rights reserved.</div>
          <div className="flex gap-8">
            <a
              href="#"
              className="hover:text-industrial-black transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-industrial-black transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const BlogSection = () => {
  const latestPosts = blogPosts.slice(0, 3);
  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-brand-blue font-bold text-sm uppercase tracking-widest mb-4">
              Blog & Berita
            </div>
            <h2 className="text-4xl font-bold">Wawasan Terbaru Industri</h2>
          </div>
          <Link
            to="/blog"
            className="text-industrial-black font-bold flex items-center gap-2 hover:text-brand-blue transition-colors"
          >
            Lihat Semua Artikel <ArrowUpRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestPosts.map((post, i) => (
            <motion.article
              key={post.id}
              whileHover={{ y: -10 }}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <Link
                to={`/blog/${post.id}`}
                className="block relative aspect-video overflow-hidden"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </Link>
              <div className="p-8 flex flex-col flex-1">
                <div className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-3">
                  {post.date}
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-brand-blue transition-colors leading-tight">
                  <Link to={`/blog/${post.id}`}>{post.title}</Link>
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-1">
                  {post.excerpt}
                </p>
                <Link
                  to={`/blog/${post.id}`}
                  className="text-sm font-bold text-industrial-black group-hover:text-brand-blue transition-colors flex items-center gap-2"
                >
                  Baca Selengkapnya <ChevronRight size={14} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Main App ---
const HomePage = () => (
  <main>
    <Hero />
    <About />
    <VisionMission />
    <Products />
    <Services />
    <Projects />
    <WhyChooseUs />
    <BlogSection />
    <ContactCTA />
  </main>
);

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="font-sans selection:bg-brand-blue selection:text-white">
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/products" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/quotation" element={<Quotation />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
