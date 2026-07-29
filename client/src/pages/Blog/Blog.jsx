import React, { useState } from 'react';
import PageBanner from '../../components/common/PageBanner';
import BlogCard from '../../components/common/BlogCard';
import SectionTitle from '../../components/ui/SectionTitle';
import Newsletter from '../../components/common/Newsletter';
import { blogs } from '../../data/blogs';
import { FaSearch, FaClock, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const featuredBlog = blogs.find((b) => b.featured) || blogs[0];

  const categories = ['all', 'Technology & Innovations', 'Oncology', 'Wellness & Prevention', 'Orthopedics'];

  const filteredBlogs = blogs.filter((b) => {
    const matchesSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCat = selectedCategory === 'all' || b.category === selectedCategory;

    return matchesSearch && matchesCat;
  });

  return (
    <div>
      <PageBanner
        badge="MEDNOVA HEALTH JOURNAL"
        title="Insights, Breakthroughs &"
        highlight="Clinical Research"
        subtitle="Explore the latest medical research in robotic surgery, targeted gene therapies, and preventive longevity."
        breadcrumbItems={[{ label: 'Blog' }]}
        image="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80"
      />

      <section className="py-16 md:py-24 gradient-bg-mesh min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Hero Article */}
          {featuredBlog && !searchQuery && selectedCategory === 'all' && (
            <div className="mb-16">
              <span className="text-xs font-sora font-semibold uppercase tracking-wider text-primary-600 bg-primary-50 px-3.5 py-1 rounded-full mb-4 inline-block">
                Featured Cover Story
              </span>

              <div className="rounded-4xl glass-card p-6 md:p-10 border border-white/80 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 relative rounded-3xl overflow-hidden aspect-[16/10] bg-slate-100">
                  <img src={featuredBlog.image} alt={featuredBlog.title} className="w-full h-full object-cover" />
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="font-semibold text-primary-600">{featuredBlog.category}</span>
                    <span>•</span>
                    <span>{featuredBlog.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><FaClock className="text-[10px]" /> {featuredBlog.readTime}</span>
                  </div>

                  <Link to={`/blog/${featuredBlog.id}`}>
                    <h2 className="text-2xl sm:text-3xl font-extrabold font-sora text-slate-900 leading-snug hover:text-primary-600 transition-colors">
                      {featuredBlog.title}
                    </h2>
                  </Link>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {featuredBlog.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-3">
                      <img src={featuredBlog.authorAvatar} alt={featuredBlog.author} className="w-9 h-9 rounded-full object-cover" />
                      <div>
                        <p className="text-xs font-bold font-sora text-slate-900">{featuredBlog.author}</p>
                        <p className="text-[10px] text-slate-400">{featuredBlog.authorRole}</p>
                      </div>
                    </div>

                    <Link
                      to={`/blog/${featuredBlog.id}`}
                      className="px-4 py-2 rounded-xl bg-primary-600 text-white font-sora text-xs font-semibold hover:bg-primary-700 transition-colors flex items-center gap-1.5"
                    >
                      Read Full Article <FaArrowRight className="text-[10px]" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Search & Category Filter */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-2xl text-xs font-sora font-semibold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'glass-panel text-slate-600 hover:bg-white'
                  }`}
                >
                  {cat === 'all' ? 'All Articles' : cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <FaSearch className="absolute left-4 top-3.5 text-slate-400 text-sm" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-800 focus:outline-none focus:border-primary-500 text-xs font-medium"
              />
            </div>
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((b) => (
              <BlogCard key={b.id} blog={b} />
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
