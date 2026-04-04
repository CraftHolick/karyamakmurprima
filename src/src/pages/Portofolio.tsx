import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Portfolio = () => {
  const projects = [
    {
      client: " Orang Tua Group ",
      project: "ConveyorUnit&FlexibleConveyor",
      image: "ConveyorUnit&FlexibleConveyor.png",
    },
    {
      client: "Naisho",
      project: "Instalasi Mesin Plastic Injection",
      image: "InstalasiMesinPlasticInjection.png",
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
    {
      client: "Coca-Cola",
      project: "Water Treatment Plant",
      image:
        "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=600",
    },
    {
      client: "Nestle",
      project: "Steam Pipeline Fabrication",
      image:
        "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=600",
    },
    {
      client: "Astra International",
      project: "Facility Management System",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
    },
  ];

  return (
    <div className="pt-24 pb-24 bg-white min-h-screen">
      <div className="bg-industrial-black py-20 mb-16 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-brand-lavender font-bold mb-8 hover:underline"
          >
            <ArrowLeft size={18} /> Kembali ke Beranda
          </Link>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Portofolio Proyek
          </h1>
          <p className="text-slate-400 max-w-2xl text-lg">
            Kumpulan proyek MEP, fabrikasi, dan industrial supply yang telah
            kami selesaikan dengan standar kualitas tinggi untuk berbagai klien
            industri terkemuka.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[400px] overflow-hidden rounded-2xl shadow-lg"
            >
              <img
                src={project.image}
                alt={project.client}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-industrial-black via-industrial-black/10 to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="text-brand-lavender text-xs font-bold uppercase tracking-widest mb-2">
                  {project.client}
                </div>
                <h4 className="text-xl font-bold text-white">
                  {project.project}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
