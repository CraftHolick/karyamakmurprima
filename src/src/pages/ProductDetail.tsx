import React, { useState, useEffect, useMemo } from "react";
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
  ShoppingCart,
  Heart,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  Clock,
  RotateCcw,
  MessageCircle,
} from "lucide-react";
import { products } from "../data/products";
import { cn } from "../../lib/utils";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const [activeTab, setActiveTab] = useState<
    "description" | "additional" | "review"
  >("description");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = products.filter(
      (p) => p.id !== id && p.category === product.category,
    );
    if (sameCategory.length > 0) return sameCategory.slice(0, 4);
    return products.filter((p) => p.id !== id).slice(0, 4);
  }, [id, product]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
        <p className="text-slate-500 mb-8">
          The product you are looking for does not exist.
        </p>
        <Link
          to="/products"
          className="bg-industrial-black text-white px-8 py-4 font-bold hover:bg-brand-blue transition-all"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const whatsappNumber = "6287775566027"; // Replace with real number
  const whatsappMessage = encodeURIComponent(
    `Halo PT Karya Makmur Prima, saya tertarik dengan produk: ${product.name}. Mohon informasi lebih lanjut.`,
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const galleryImages = product.images?.length
    ? product.images
    : [product.image];
  const [selectedImage, setSelectedImage] = useState(galleryImages[0]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const imgs = product.images?.length ? product.images : [product.image];
    setSelectedImage(imgs[0]);
  }, [id]);

  return (
    <div className="pt-24 pb-24 bg-white">
      {/* Breadcrumbs */}
      <div className="bg-slate-50 py-12 mb-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">Product Details</h1>
          <div className="flex items-center justify-center gap-2 text-sm text-slate-500 font-medium">
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight size={14} />
            <Link
              to="/products"
              className="hover:text-brand-blue transition-colors"
            >
              Shop
            </Link>
            <ChevronRight size={14} />
            <span className="text-slate-400">{product.category}</span>
            <ChevronRight size={14} />
            <span className="text-industrial-black">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          {/* Product Images */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-square rounded-3xl overflow-hidden bg-slate-50 border border-slate-100"
            >
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 bg-green-500 text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                {product.stock}
              </div>
            </motion.div>
            <div className="grid grid-cols-2 gap-4 max-w-[220px]">
              {galleryImages.slice(0, 2).map((img, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedImage(img)}
                  className={cn(
                    "aspect-square rounded-xl overflow-hidden bg-slate-50 border-2 transition-all cursor-pointer",
                    selectedImage === img
                      ? "border-brand-blue"
                      : "border-transparent hover:border-slate-200",
                  )}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <div className="text-brand-blue font-bold text-xs uppercase tracking-widest mb-3">
              {product.category}
            </div>
            <h2 className="text-4xl font-bold mb-4">{product.name}</h2>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={
                      i < Math.floor(product.rating) ? "currentColor" : "none"
                    }
                    className={
                      i < Math.floor(product.rating) ? "" : "text-slate-200"
                    }
                  />
                ))}
                <span className="text-sm text-slate-400 font-bold ml-1">
                  {product.rating}
                </span>
              </div>
              <div className="w-px h-4 bg-slate-200" />
              <span className="text-sm text-slate-500 font-medium">
                ({product.reviews} Customer Reviews)
              </span>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl font-bold text-industrial-black">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-slate-400 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <p className="text-slate-600 leading-8 text-sm md:text-base whitespace-pre-line">
              {product.description}
            </p>

            {product.colors && (
              <div className="mb-8">
                <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">
                  Color
                </h4>
                <div className="flex gap-3">
                  {product.colors.map((color, i) => (
                    <button
                      key={i}
                      className={cn(
                        "w-8 h-8 rounded-full border-2 transition-all",
                        i === 0
                          ? "border-brand-blue ring-2 ring-brand-blue/20"
                          : "border-transparent hover:border-slate-300",
                      )}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-6 mb-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#25D366] text-white px-8 py-5 font-bold rounded-xl hover:bg-[#128C7E] transition-all flex items-center justify-center gap-3 shadow-lg shadow-green-500/20 group"
              >
                <MessageCircle
                  size={24}
                  className="group-hover:scale-110 transition-transform"
                />
                WhatsApp Me
              </a>
              <button className="p-5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all text-slate-400 hover:text-red-500">
                <Heart size={24} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-10 border-t border-slate-100">
              <div className="text-sm">
                <span className="text-slate-400 font-bold uppercase tracking-widest mr-2">
                  SKU:
                </span>
                <span className="text-industrial-black font-medium">
                  PRD-{product.id.slice(0, 8).toUpperCase()}
                </span>
              </div>
              <div className="text-sm">
                <span className="text-slate-400 font-bold uppercase tracking-widest mr-2">
                  Tags:
                </span>
                <span className="text-industrial-black font-medium">
                  {product.tags?.join(", ")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mb-24">
          <div className="flex items-center justify-center gap-12 border-b border-slate-100 mb-12">
            {[
              { id: "description", label: "Description" },
              { id: "additional", label: "Additional Information" },
              { id: "review", label: "Review" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "pb-4 text-[11px] md:text-sm font-bold uppercase tracking-[0.12em] transition-all relative",
                  activeTab === tab.id
                    ? "text-industrial-black"
                    : "text-slate-400 hover:text-industrial-black",
                )}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-brand-blue"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto">
            {activeTab === "description" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="prose prose-slate max-w-none"
              >
                <p className="text-slate-600 leading-8 text-sm md:text-base">
                  {product.description} Lorem ipsum dolor sit amet, consectetur
                  adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                  dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                  exercitation ullamco laboris nisi ut aliquip ex ea commodo
                  consequat.
                </p>
                <p className="text-slate-600 leading-8 text-sm md:text-base">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia
                  deserunt mollit anim id est laborum.
                </p>
              </motion.div>
            )}

            {activeTab === "additional" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-brand-blue text-white">
                        <th className="p-6 font-bold uppercase tracking-widest text-sm">
                          Feature
                        </th>
                        <th className="p-6 font-bold uppercase tracking-widest text-sm">
                          Description
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {product.specs &&
                        Object.entries(product.specs).map(([key, value]) => (
                          <tr
                            key={key}
                            className="hover:bg-white transition-colors"
                          >
                            <td className="p-6 font-bold text-industrial-black bg-slate-100/50 w-1/3">
                              {key}
                            </td>
                            <td className="p-6 text-slate-600 whitespace-pre-line">
                              {value}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === "review" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="text-4xl font-bold mb-4">{product.rating}</div>
                <div className="flex items-center justify-center gap-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={24} fill="currentColor" />
                  ))}
                </div>
                <p className="text-slate-500">
                  Based on {product.reviews} customer reviews
                </p>
                <button className="mt-8 px-8 py-4 bg-industrial-black text-white font-bold rounded-xl hover:bg-brand-blue transition-all">
                  Write a Review
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div>
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="text-brand-blue font-bold text-xs uppercase tracking-widest mb-3">
                Related Products
              </div>
              <h2 className="text-3xl font-bold">Explore Related Products</h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs md:text-sm font-semibold text-industrial-black transition-colors hover:text-brand-blue"
            >
              View All <ArrowLeft size={20} className="rotate-180" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="group">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-50 mb-4 border border-slate-100">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[10px] font-bold px-2 py-1 rounded">
                    {p.category}
                  </div>
                </div>
                <h3 className="font-bold group-hover:text-brand-blue transition-colors">
                  {p.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-bold">${p.price}</span>
                  {p.originalPrice && (
                    <span className="text-xs text-slate-400 line-through">
                      ${p.originalPrice}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Features Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-24 pt-12 border-t border-slate-100">
          {[
            {
              icon: <Truck size={32} />,
              title: "Free Shipping",
              desc: "Free shipping for order above $150",
            },
            {
              icon: <RotateCcw size={32} />,
              title: "Money Back Guarantee",
              desc: "Within 30 days",
            },
            {
              icon: <Clock size={32} />,
              title: "24/7 Support",
              desc: "We support online all days",
            },
            {
              icon: <ShieldCheck size={32} />,
              title: "Pro Quality Support",
              desc: "24/7 Live support",
            },
          ].map((feature, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="text-brand-blue">{feature.icon}</div>
              <div>
                <h4 className="font-bold text-sm">{feature.title}</h4>
                <p className="text-xs text-slate-500">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
