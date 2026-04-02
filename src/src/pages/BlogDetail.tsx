import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ChevronRight,
  Calendar,
  User,
  Tag,
  ArrowLeft,
  Share2,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MessageCircle,
} from "lucide-react";
import { blogPosts } from "../data/blog";

const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
        <p className="text-slate-500 mb-8">
          The blog post you are looking for does not exist.
        </p>
        <Link
          to="/blog"
          className="bg-industrial-black text-white px-8 py-4 font-bold hover:bg-brand-blue transition-all"
        >
          Back to Blog
        </Link>
      </div>
    );
  }

  const otherPosts = blogPosts.filter((p) => p.id !== id).slice(0, 3);

  return (
    <div className="pt-24 pb-24 bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-slate-50 py-12 mb-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-slate-500 font-medium mb-6">
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight size={14} />
            <Link
              to="/blog"
              className="hover:text-brand-blue transition-colors"
            >
              Blog
            </Link>
            <ChevronRight size={14} />
            <span className="text-industrial-black truncate max-w-[200px]">
              {post.title}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-6 text-sm text-slate-400 font-bold uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-brand-blue" />
              {post.date}
            </div>
            <div className="flex items-center gap-2">
              <User size={16} className="text-brand-blue" />
              {post.author}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          {/* Featured Image */}
          <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Content */}
          <div
            className="prose prose-slate prose-lg max-w-none prose-headings:text-industrial-black prose-a:text-brand-blue prose-img:rounded-2xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags & Share */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 pt-12 border-t border-slate-100">
            <div className="flex flex-wrap gap-2">
              {post.tags?.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 bg-slate-50 text-slate-500 text-xs font-bold rounded-full border border-slate-100"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Share:
              </span>
              <div className="flex gap-2">
                <button className="p-2.5 rounded-full border border-slate-200 text-slate-400 hover:text-brand-blue hover:border-brand-blue transition-all">
                  <Facebook size={18} />
                </button>
                <button className="p-2.5 rounded-full border border-slate-200 text-slate-400 hover:text-brand-blue hover:border-brand-blue transition-all">
                  <Twitter size={18} />
                </button>
                <button className="p-2.5 rounded-full border border-slate-200 text-slate-400 hover:text-brand-blue hover:border-brand-blue transition-all">
                  <Linkedin size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Author Bio */}
          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div className="w-24 h-24 bg-brand-blue/10 rounded-full flex items-center justify-center text-brand-blue shrink-0">
              <User size={48} />
            </div>
            <div className="text-center md:text-left">
              <h4 className="text-xl font-bold mb-2">{post.author}</h4>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                Seorang ahli engineering dengan pengalaman lebih dari 10 tahun
                di industri manufaktur dan MEP. Berdedikasi untuk berbagi
                pengetahuan teknis dan tren industri terbaru.
              </p>
              <button className="text-brand-blue font-bold text-sm hover:underline">
                Lihat Semua Artikel
              </button>
            </div>
          </div>

          {/* Related Posts */}
          <div className="pt-24 border-t border-slate-100">
            <h3 className="text-2xl font-bold mb-12">Artikel Terkait</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {otherPosts.map((p) => (
                <Link key={p.id} to={`/blog/${p.id}`} className="group block">
                  <div className="aspect-video rounded-2xl overflow-hidden mb-4 border border-slate-100">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h4 className="font-bold group-hover:text-brand-blue transition-colors leading-tight mb-2">
                    {p.title}
                  </h4>
                  <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">
                    {p.date}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogDetail;
