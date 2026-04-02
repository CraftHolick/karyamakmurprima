import React from 'react';
import { Settings, Zap, Droplets, Wind, ShieldCheck, Factory, Truck, Wrench } from 'lucide-react';
import { Service } from '../types';
import { Link } from 'react-router-dom';

export const services: Service[] = [
  { 
    id: "mechanical",
    icon: <Settings size={32} />, 
    title: "Mechanical", 
    desc: "Instalasi mesin industri, fabrikasi struktur, dan sistem perpipaan mekanikal.",
    longDesc: "Layanan mechanical kami mencakup instalasi mesin industri berat, fabrikasi struktur baja, dan sistem perpipaan mekanikal yang kompleks. Kami memastikan setiap komponen dipasang dengan presisi tinggi untuk menjamin performa optimal dan keamanan operasional.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000",
    features: ["Instalasi Mesin Industri", "Fabrikasi Struktur Baja", "Sistem Perpipaan Mekanikal", "Overhaul Mesin"]
  },
  { 
    id: "electrical",
    icon: <Zap size={32} />, 
    title: "Electrical", 
    desc: "Sistem panel TM/TR, instalasi kabel power, dan sistem kontrol otomatisasi.",
    longDesc: "Kami menyediakan solusi kelistrikan industri yang komprehensif, mulai dari sistem panel TM/TR, instalasi kabel power, hingga sistem kontrol otomatisasi yang canggih. Keamanan dan efisiensi energi adalah prioritas utama kami dalam setiap proyek electrical.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1000",
    features: ["Panel TM/TR", "Instalasi Kabel Power", "Sistem Kontrol Otomatisasi", "Penerangan Industri"]
  },
  { 
    id: "plumbing",
    icon: <Droplets size={32} />, 
    title: "Plumbing", 
    desc: "Instalasi air bersih, air kotor, dan sistem pengolahan limbah industri.",
    longDesc: "Sistem plumbing industri kami dirancang untuk menangani instalasi air bersih, air kotor, dan sistem pengolahan limbah industri secara efisien. Kami menggunakan material berkualitas tinggi untuk mencegah kebocoran dan memastikan aliran yang lancar.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1000",
    features: ["Instalasi Air Bersih", "Sistem Air Kotor", "Pengolahan Limbah Industri", "Instalasi Pompa"]
  },
  { 
    id: "hvac",
    icon: <Wind size={32} />, 
    title: "HVAC", 
    desc: "Sistem pendingin ruangan skala industri dan ventilasi udara terkontrol.",
    longDesc: "Layanan HVAC kami mencakup desain dan instalasi sistem pendingin ruangan skala industri serta ventilasi udara terkontrol. Kami memastikan sirkulasi udara yang optimal untuk kenyamanan pekerja dan kebutuhan teknis mesin.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000",
    features: ["AC Central Industri", "Ventilasi Udara", "Chiller System", "Ducting Installation"]
  },
  { 
    id: "fire-system",
    icon: <ShieldCheck size={32} />, 
    title: "Fire System", 
    desc: "Instalasi hydrant, sprinkler, dan sistem deteksi kebakaran dini.",
    longDesc: "Keamanan aset Anda adalah prioritas kami. Kami menyediakan instalasi sistem pemadam kebakaran yang lengkap, termasuk hydrant, sprinkler, dan sistem deteksi kebakaran dini yang terintegrasi untuk perlindungan maksimal.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1000",
    features: ["Instalasi Hydrant", "Sprinkler System", "Fire Alarm", "Fire Extinguisher Supply"]
  },
  { 
    id: "fabrication",
    icon: <Factory size={32} />, 
    title: "Fabrication", 
    desc: "Pembuatan komponen kustom sesuai spesifikasi teknis industri Anda.",
    longDesc: "Kami menawarkan layanan fabrikasi kustom untuk berbagai komponen industri. Dengan peralatan modern dan tenaga ahli, kami mampu memproduksi komponen dengan spesifikasi teknis yang sangat detail sesuai kebutuhan Anda.",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=1000",
    features: ["Custom Metal Work", "Welding Services", "Sheet Metal Fabrication", "Machining Components"]
  },
  { 
    id: "general-supply",
    icon: <Truck size={32} />, 
    title: "General Supply", 
    desc: "Penyediaan spare part industri dan peralatan pendukung operasional.",
    longDesc: "Sebagai mitra supply Anda, kami menyediakan berbagai spare part industri dan peralatan pendukung operasional dari brand terpercaya. Kami menjamin ketersediaan barang dan pengiriman yang tepat waktu untuk kelancaran produksi Anda.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000",
    features: ["Spare Part Industri", "Peralatan Safety", "Tools & Hardware", "Lubricants & Chemicals"]
  },
  { 
    id: "maintenance",
    icon: <Wrench size={32} />, 
    title: "Maintenance", 
    desc: "Layanan perawatan berkala untuk memastikan efisiensi mesin maksimal.",
    longDesc: "Layanan maintenance kami dirancang untuk mencegah kerusakan mendadak dan memperpanjang usia pakai mesin Anda. Kami menawarkan perawatan berkala yang komprehensif untuk memastikan efisiensi mesin tetap maksimal.",
    image: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=1000",
    features: ["Preventive Maintenance", "Corrective Maintenance", "Machine Calibration", "Technical Support 24/7"]
  },
];
