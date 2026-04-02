import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ChevronRight,
  ArrowLeft,
  Phone,
  Mail,
  CheckCircle2,
  Share2,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Star,
} from "lucide-react";
import { services } from "../data/services";
import { cn } from "../../lib/utils";

const ServiceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const service = services.find((s) => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
        <p className="text-slate-500 mb-8">
          The service you are looking for does not exist.
        </p>
        <Link
          to="/"
          className="bg-industrial-black text-white px-8 py-4 font-bold hover:bg-brand-blue transition-all"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const otherServices = services.filter((s) => s.id !== id);

  return (
    <div className="pt-40 pb-24 bg-white">
      {/* Breadcrumbs */}
      <div className="bg-slate-50 py-12 mb-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">{service.title}</h1>
          <div className="flex items-center justify-center gap-2 text-sm text-slate-500 font-medium">
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight size={14} />
            <span className="text-slate-400">Services</span>
            <ChevronRight size={14} />
            <span className="text-industrial-black">{service.title}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Service Image & Basic Info */}
              <div className="grid md:grid-cols-2 gap-8">
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg border border-slate-100">
                  <img
                    src={
                      service.image ||
                      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000"
                    }
                    alt={service.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="text-brand-blue font-bold text-xs uppercase tracking-widest mb-3">
                    Service Category
                  </div>
                  <h2 className="text-3xl font-bold mb-4">
                    {service.title} Solutions
                  </h2>
                  <div className="flex items-center gap-1 text-yellow-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                    <span className="text-slate-400 text-xs ml-2 font-medium">
                      (4.9/5 Based on 120+ Projects)
                    </span>
                  </div>
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    {service.desc}
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                        <CheckCircle2 size={14} />
                      </div>
                      Certified Engineers
                    </div>
                    <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                        <CheckCircle2 size={14} />
                      </div>
                      24/7 Technical Support
                    </div>
                    <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                        <CheckCircle2 size={14} />
                      </div>
                      International Safety Standards
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="bg-industrial-black text-white px-8 py-4 font-bold hover:bg-brand-blue transition-all flex-1">
                      Request Quote
                    </button>
                    <button className="border border-slate-200 px-8 py-4 font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                      <Phone size={18} /> Call Us
                    </button>
                  </div>
                </div>
              </div>

              {/* Tabs / Detailed Description */}
              <div className="border-t border-slate-100 pt-12">
                <div className="flex gap-8 border-b border-slate-100 mb-8">
                  <button className="pb-4 border-b-2 border-brand-blue font-bold text-sm uppercase tracking-wider">
                    Description
                  </button>
                  <button className="pb-4 border-b-2 border-transparent text-slate-400 font-bold text-sm uppercase tracking-wider hover:text-industrial-black transition-colors">
                    Specifications
                  </button>
                  <button className="pb-4 border-b-2 border-transparent text-slate-400 font-bold text-sm uppercase tracking-wider hover:text-industrial-black transition-colors">
                    Case Studies
                  </button>
                </div>
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {service.longDesc}
                  </p>
                  <h3 className="text-xl font-bold mb-4">
                    Key Features & Benefits
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-4 list-none p-0">
                    {service.features?.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100"
                      >
                        <div className="mt-1 text-brand-blue">
                          <CheckCircle2 size={18} />
                        </div>
                        <span className="text-sm font-medium text-slate-700">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Share */}
              <div className="flex items-center gap-6 pt-8 border-t border-slate-100">
                <span className="text-sm font-bold uppercase tracking-widest text-slate-400">
                  Share Service:
                </span>
                <div className="flex gap-4">
                  <button className="p-2 rounded-full border border-slate-200 text-slate-400 hover:text-brand-blue hover:border-brand-blue transition-all">
                    <Facebook size={18} />
                  </button>
                  <button className="p-2 rounded-full border border-slate-200 text-slate-400 hover:text-brand-blue hover:border-brand-blue transition-all">
                    <Twitter size={18} />
                  </button>
                  <button className="p-2 rounded-full border border-slate-200 text-slate-400 hover:text-brand-blue hover:border-brand-blue transition-all">
                    <Linkedin size={18} />
                  </button>
                  <button className="p-2 rounded-full border border-slate-200 text-slate-400 hover:text-brand-blue hover:border-brand-blue transition-all">
                    <Instagram size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                Other Services
              </h3>
              <div className="space-y-4">
                {otherServices.map((item) => (
                  <Link
                    key={item.id}
                    to={`/services/${item.id}`}
                    className="flex items-center justify-between rounded-2xl border border-slate-100 p-4 hover:border-brand-blue/30 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-brand-blue">{item.icon}</div>
                      <div>
                        <h4 className="font-bold">{item.title}</h4>
                        <p className="text-xs uppercase tracking-wider text-slate-400">
                          Industrial Solution
                        </p>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-slate-400" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-industrial-black p-8 rounded-2xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/20 blur-3xl rounded-full -mr-16 -mt-16" />
              <h3 className="text-xl font-bold mb-4 relative z-10">
                Need Custom Solution?
              </h3>
              <p className="text-slate-400 text-sm mb-6 relative z-10 leading-relaxed">
                Our team of experts is ready to help you with any industrial
                engineering challenge.
              </p>
              <button className="w-full bg-brand-blue text-white py-4 font-bold rounded-lg hover:bg-white hover:text-industrial-black transition-all relative z-10">
                Contact Expert
              </button>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <h3 className="text-xl font-bold mb-6">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Mail className="text-brand-blue shrink-0" size={20} />
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">
                      Email
                    </div>
                    <div className="text-sm font-medium">
                      info@karyamakmurprima.co.id
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-brand-blue shrink-0" size={20} />
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">
                      Telepon
                    </div>
                    <div className="text-sm font-medium">+62 (21) 555-0123</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
