import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Portfolio = () => {
  const projects = [
    {
      client: " Orang Tua Group ",
      project: "Conveyor Unit & FlexibleConveyor",
      image: "/Image/Products/OrangTuaGrup.png",
    },
    {
      client: "Naisho",
      project: "Instalasi Mesin Plastic Injection",
      image: "/Image/Products/NaishoInstalasiMesin.png",
    },
    {
      client: "PT Dong II",
      project: "Casting flat belt conveyor",
      image: "/Image/Products/PTDongConveyorunit.png",
    },
    {
      client: "PT Hasta Adi",
      project: "inclined belt conveyor",
      image: "/Image/Products/PTHastaAdiConveyorUnit.png",
    },
    {
      client: "PT Samudera Indonesia Conveyor Soda",
      project: "hopper belt conveyor",
      image: "/Image/Products/SamuderaIndonesia.png",
    },
    {
      client: "Waste For Change",
      project: "Plumbing Infrastructure",
      image: "/Image/Products/MezaninePengolahSampah.png",
    },
    {
      client: "Millan Ceramics",
      project: "Inspeksi Dust Collector",
      image: "/Image/Products/InspeksiDustCollector.png",
    },
    {
      client: "Ihara",
      project: "Service HVAC",
      image: "/Image/Products/ServiceHVAC.png",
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
