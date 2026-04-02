import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ChevronRight, Send, CheckCircle2, ArrowLeft } from "lucide-react";
import { products } from "../data/products";

const Quotation = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    product: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      console.log("FETCHING TO /api/quotation", formData);

      const response = await fetch("/api/quotation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      console.log("API RESULT:", result);

      if (!response.ok) {
        throw new Error(result.error || "Failed to send quotation request");
      }

      alert("Permintaan berhasil dikirim!");
      setFormData({
        name: "",
        email: "",
        product: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting quotation:", error);
      alert(
        "Maaf, terjadi kesalahan saat mengirim permintaan. Silakan coba lagi nanti.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-24 pb-24 flex items-center justify-center bg-slate-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-12 rounded-3xl shadow-xl text-center border border-slate-100"
        >
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-bold mb-4">Permintaan Terkirim!</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Terima kasih, <strong>{formData.name}</strong>. Seluruh detail
            permintaan penawaran Anda untuk <strong>{formData.product}</strong>{" "}
            telah dikirimkan ke email admin{" "}
            <strong>zakyshiddiqy@gmail.com</strong>.
          </p>
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-brand-blue font-bold hover:underline"
            >
              <ArrowLeft size={18} /> Kembali ke Beranda
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 bg-white min-h-screen">
      <div className="bg-slate-50 py-16 mb-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Request Quotation
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Dapatkan penawaran harga terbaik untuk kebutuhan industri Anda. Tim
            kami akan merespon dalam waktu kurang dari 24 jam.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
          <div className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-slate-400">
                    Nama Pribadi / Perusahaan
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Contoh: PT Maju Jaya"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue transition-all"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-slate-400">
                    Email Bisnis
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="email@perusahaan.com"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue transition-all"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-slate-400">
                  Pilih Produk / Layanan
                </label>
                <select
                  required
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue transition-all appearance-none"
                  value={formData.product}
                  onChange={(e) =>
                    setFormData({ ...formData, product: e.target.value })
                  }
                >
                  <option value="">-- Pilih Produk --</option>
                  <optgroup label="Products">
                    {products.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Services">
                    <option value="Mechanical Service">
                      Mechanical Service
                    </option>
                    <option value="Electrical Service">
                      Electrical Service
                    </option>
                    <option value="Plumbing Service">Plumbing Service</option>
                    <option value="HVAC Service">HVAC Service</option>
                  </optgroup>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-slate-400">
                  Pesan Tambahan (Opsional)
                </label>
                <textarea
                  rows={4}
                  placeholder="Jelaskan kebutuhan spesifik Anda..."
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue transition-all resize-none"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-industrial-black text-white py-5 font-bold rounded-xl hover:bg-brand-blue transition-all flex items-center justify-center gap-3 shadow-xl shadow-industrial-black/10 group disabled:bg-slate-400 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>Mengirim Permintaan...</>
                ) : (
                  <>
                    Kirim Permintaan{" "}
                    <Send
                      size={20}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-400 font-medium">
                Permintaan Anda akan dikirimkan ke{" "}
                <strong>zakyshiddiqy@gmail.com</strong>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quotation;
