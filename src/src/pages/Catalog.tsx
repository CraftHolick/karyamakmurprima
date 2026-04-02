import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Filter,
  ChevronRight,
  Star,
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { products } from "../data/products";
import { cn } from "../../lib/utils";

const Catalog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const categories = useMemo(() => {
    const cats = products.map((p) => p.category);
    return Array.from(new Set(cats));
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory =
        !selectedCategory || product.category === selectedCategory;
      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchQuery, selectedCategory, priceRange]);

  return (
    <div className="pt-24 pb-24 bg-white min-h-screen">
      {/* Header */}
      <div className="bg-slate-50 py-12 mb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold mb-4">Explore All Products</h1>
              <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                <Link
                  to="/"
                  className="hover:text-brand-blue transition-colors"
                >
                  Home
                </Link>
                <ChevronRight size={14} />
                <span className="text-industrial-black">Shop</span>
              </div>
            </div>
            <div className="relative max-w-md w-full">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Sidebar Filters */}
          <>
            {/* Desktop Filters */}
            <aside className="hidden lg:block lg:col-span-3 space-y-8">
              {/* Categories */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">
                  Categories
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setSelectedCategory(null);
                      setIsFilterOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-all",
                      !selectedCategory
                        ? "bg-brand-blue text-white"
                        : "hover:bg-slate-50 text-slate-600",
                    )}
                  >
                    All Categories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setIsFilterOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-all",
                        selectedCategory === cat
                          ? "bg-brand-blue text-white"
                          : "hover:bg-slate-50 text-slate-600",
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">
                  Price Range
                </h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="2000"
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], parseInt(e.target.value)])
                    }
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                  />
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span>$0</span>
                    <span className="text-brand-blue">${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Reset */}
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  setSearchQuery("");
                  setPriceRange([0, 2000]);
                }}
                className="w-full py-3 border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all"
              >
                Reset All Filters
              </button>
            </aside>

            {/* Mobile Filter Drawer */}
            <AnimatePresence>
              {isFilterOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/45 z-[60] lg:hidden"
                    onClick={() => setIsFilterOpen(false)}
                  />

                  <motion.aside
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 30, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="fixed top-4 right-4 h-[calc(100dvh-2rem)] w-[300px] bg-white rounded-[28px] shadow-2xl z-[70] lg:hidden overflow-hidden flex flex-col"
                  >
                    <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-slate-100">
                      <h2 className="text-2xl font-bold">Filters</h2>
                      <button
                        onClick={() => setIsFilterOpen(false)}
                        className="p-2"
                      >
                        <X size={22} />
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto px-5 py-5 space-y-8">
                      {/* Categories */}
                      <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">
                          Categories
                        </h3>
                        <div className="space-y-2">
                          <button
                            onClick={() => {
                              setSelectedCategory(null);
                              setIsFilterOpen(false);
                            }}
                            className={cn(
                              "w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all",
                              !selectedCategory
                                ? "bg-brand-blue text-white"
                                : "hover:bg-slate-50 text-slate-600",
                            )}
                          >
                            All Categories
                          </button>
                          {categories.map((cat) => (
                            <button
                              key={cat}
                              onClick={() => {
                                setSelectedCategory(cat);
                                setIsFilterOpen(false);
                              }}
                              className={cn(
                                "w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all",
                                selectedCategory === cat
                                  ? "bg-brand-blue text-white"
                                  : "hover:bg-slate-50 text-slate-600",
                              )}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Price Range */}
                      <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">
                          Price Range
                        </h3>
                        <div className="space-y-4">
                          <input
                            type="range"
                            min="0"
                            max="2000"
                            step="50"
                            value={priceRange[1]}
                            onChange={(e) =>
                              setPriceRange([
                                priceRange[0],
                                parseInt(e.target.value),
                              ])
                            }
                            className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                          />
                          <div className="flex items-center justify-between text-sm font-bold">
                            <span>$0</span>
                            <span className="text-brand-blue">
                              ${priceRange[1]}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Reset */}
                      <button
                        onClick={() => {
                          setSelectedCategory(null);
                          setSearchQuery("");
                          setPriceRange([0, 2000]);
                        }}
                        className="w-full py-3 border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  </motion.aside>
                </>
              )}
            </AnimatePresence>
          </>

          {/* Product Grid */}
          <main className="lg:col-span-9">
            <div className="flex items-center justify-between mb-8">
              <p className="text-sm text-slate-500 font-medium">
                Showing{" "}
                <span className="text-industrial-black font-bold">
                  {filteredProducts.length}
                </span>{" "}
                products
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsFilterOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-bold"
                >
                  <Filter size={18} /> Filters
                </button>
                <div className="hidden sm:flex items-center gap-2 p-1 bg-slate-50 rounded-lg border border-slate-200">
                  <button className="p-1.5 bg-white shadow-sm rounded-md text-brand-blue">
                    <LayoutGrid size={18} />
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-industrial-black transition-colors">
                    <List size={18} />
                  </button>
                </div>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="group"
                  >
                    <Link to={`/product/${product.id}`} className="block">
                      <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-50 mb-4 border border-slate-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        {product.originalPrice && (
                          <div className="absolute top-4 left-4 bg-brand-blue text-white text-[10px] font-bold px-2 py-1 rounded">
                            {Math.round(
                              (1 - product.price / product.originalPrice) * 100,
                            )}
                            % OFF
                          </div>
                        )}
                      </div>
                      <div className="space-y-2">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                          {product.category}
                        </div>
                        <h3 className="font-bold group-hover:text-brand-blue transition-colors">
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-1 text-yellow-400 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              fill={
                                i < Math.floor(product.rating)
                                  ? "currentColor"
                                  : "none"
                              }
                              className={
                                i < Math.floor(product.rating)
                                  ? ""
                                  : "text-slate-200"
                              }
                            />
                          ))}
                          <span className="text-[10px] text-slate-400 font-bold ml-1">
                            {product.rating}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-lg font-bold">
                            ${product.price}
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-slate-400 line-through">
                              ${product.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-24 text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                  <Search size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">No products found</h3>
                <p className="text-slate-500">
                  Try adjusting your search or filters to find what you're
                  looking for.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Catalog;
