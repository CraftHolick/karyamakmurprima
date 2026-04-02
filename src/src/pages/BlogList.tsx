import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ChevronRight, Calendar, User, Tag, ArrowRight } from "lucide-react";
import { blogPosts } from "../data/blog";

const BlogList = () => {
  return (
    <div className="pt-24 pb-24 bg-white min-h-screen">
      {/* Header */}
      <div className="bg-slate-50 py-16 mb-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Blog & Berita Industri
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Dapatkan wawasan terbaru, tips engineering, dan berita seputar dunia
            industri dari para ahli kami.
          </p>
          <div className="flex items-center justify-center gap-2 mt-8 text-sm text-slate-500 font-medium">
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight size={14} />
            <span className="text-industrial-black">Blog</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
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
                <div className="absolute top-4 left-4">
                  <span className="bg-brand-blue text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
              </Link>

              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-slate-400 font-bold uppercase tracking-widest mb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    {post.date}
                  </div>
                  <div className="w-1 h-1 bg-slate-200 rounded-full" />
                  <div className="flex items-center gap-1.5">
                    <User size={14} />
                    {post.author}
                  </div>
                </div>

                <h2 className="text-xl font-bold mb-4 leading-tight">
                  <Link to={`/blog/${post.id}`}>{post.title}</Link>
                </h2>

                <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-1">
                  {post.excerpt}
                </p>

                <Link
                  to={`/blog/${post.id}`}
                  className="inline-flex items-center gap-2 text-sm font-bold"
                >
                  <span className="text-industrial-black transition-colors duration-200 group-hover:text-brand-blue">
                    Baca Selengkapnya
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-industrial-black transition-transform duration-200 group-hover:text-brand-blue"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogList;
