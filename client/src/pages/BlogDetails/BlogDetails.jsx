import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumb from '../../components/ui/Breadcrumb';
import GlassCard from '../../components/ui/GlassCard';
import BlogCard from '../../components/common/BlogCard';
import Button from '../../components/ui/Button';
import { blogs } from '../../data/blogs';
import { 
  FaClock, 
  FaUser, 
  FaTwitter, 
  FaFacebookF, 
  FaLinkedinIn, 
  FaLink, 
  FaCheck, 
  FaComment,
  FaShareAlt
} from 'react-icons/fa';

export default function BlogDetails() {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === id) || blogs[0];

  const [copied, setCopied] = useState(false);
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentsList, setCommentsList] = useState([
    { name: 'Dr. Arthur Pendelton', date: 'July 25, 2026', text: 'Exceptional overview of sub-millimeter robotic precision in coronary bypass. The tactile telemetry sensors are indeed a game changer.' },
    { name: 'Sarah Jenkins', date: 'July 26, 2026', text: 'Very informative article! Thank you MedNova team for publishing clear medical insights for patients.' }
  ]);

  const relatedBlogs = blogs.filter((b) => b.id !== blog.id);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (commentName && commentText) {
      setCommentsList([
        ...commentsList,
        { name: commentName, date: 'Just now', text: commentText }
      ]);
      setCommentName('');
      setCommentText('');
    }
  };

  return (
    <div className="pt-28 pb-20 gradient-bg-mesh">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: 'Blog', link: '/blog' }, { label: blog.title }]} />

        {/* Article Header */}
        <div className="space-y-4 mb-8">
          <span className="text-xs font-sora font-semibold uppercase tracking-wider text-primary-600 bg-primary-50 px-3.5 py-1 rounded-full inline-block">
            {blog.category}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sora text-slate-900 leading-tight">
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-200/80 text-xs text-slate-500">
            <div className="flex items-center gap-3">
              <img src={blog.authorAvatar} alt={blog.author} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
              <div>
                <p className="font-bold text-slate-900 font-sora">{blog.author}</p>
                <p className="text-[10px] text-slate-400">{blog.authorRole}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span>{blog.date}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><FaClock className="text-[10px]" /> {blog.readTime}</span>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="rounded-3xl overflow-hidden aspect-video shadow-2xl mb-10 border-4 border-white">
          <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        </div>

        {/* Main Article Content & Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Main Article Text */}
          <div className="lg:col-span-8">
            <GlassCard className="p-8 md:p-10 border border-white/80 shadow-xl space-y-6">
              <div 
                className="prose max-w-none text-slate-700 text-sm leading-relaxed font-inter space-y-4"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />

              {/* Tags Row */}
              <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <span className="text-xs font-sora font-semibold text-slate-400 mr-2">Tags:</span>
                {blog.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-xl font-medium">
                    #{tag}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Sidebar Share & Author info */}
          <div className="lg:col-span-4 space-y-6">
            {/* Share Card */}
            <GlassCard className="p-6 border border-slate-100">
              <h4 className="text-xs font-sora font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <FaShareAlt className="text-primary-500" /> Share Article
              </h4>
              <div className="flex items-center gap-3">
                <button className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center hover:opacity-90 transition-opacity">
                  <FaTwitter />
                </button>
                <button className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center hover:opacity-90 transition-opacity">
                  <FaFacebookF />
                </button>
                <button className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center hover:opacity-90 transition-opacity">
                  <FaLinkedinIn />
                </button>
                <button
                  onClick={handleCopyLink}
                  className="w-10 h-10 rounded-xl bg-slate-800 text-white flex items-center justify-center hover:bg-slate-700 transition-colors"
                  title="Copy Article Link"
                >
                  {copied ? <FaCheck className="text-emerald-400" /> : <FaLink />}
                </button>
              </div>
              {copied && <p className="text-[11px] text-emerald-600 mt-2 font-semibold">Link copied to clipboard!</p>}
            </GlassCard>

            {/* Author Bio Card */}
            <GlassCard className="p-6 border border-slate-100 text-center space-y-3">
              <img src={blog.authorAvatar} alt={blog.author} className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-primary-500 shadow-md" />
              <h4 className="text-base font-bold font-sora text-slate-900">{blog.author}</h4>
              <p className="text-xs text-primary-600 font-semibold">{blog.authorRole}</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                Leader in clinical medical research, heading MedNova's academic publications desk and international trials.
              </p>
            </GlassCard>
          </div>
        </div>

        {/* Comments Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold font-sora text-slate-900 mb-6 flex items-center gap-2">
            <FaComment className="text-primary-500" /> Patient & Peer Discussion ({commentsList.length})
          </h3>

          <div className="space-y-4 mb-8">
            {commentsList.map((comm, idx) => (
              <GlassCard key={idx} className="p-6 border border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold font-sora text-slate-900">{comm.name}</span>
                  <span className="text-xs text-slate-400">{comm.date}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{comm.text}</p>
              </GlassCard>
            ))}
          </div>

          {/* Add Comment Form */}
          <GlassCard className="p-6 md:p-8 border border-slate-100">
            <h4 className="text-base font-bold font-sora text-slate-900 mb-4">Leave a Reply</h4>
            <form onSubmit={handleAddComment} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name..."
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Comment</label>
                <textarea
                  rows="4"
                  required
                  placeholder="Write your thoughts or clinical inquiry..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500"
                ></textarea>
              </div>

              <Button type="submit" variant="primary" size="sm">
                Submit Comment
              </Button>
            </form>
          </GlassCard>
        </div>

        {/* Related Articles */}
        {relatedBlogs.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold font-sora text-slate-900 mb-6">Related Health Journal Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedBlogs.slice(0, 3).map((b) => (
                <BlogCard key={b.id} blog={b} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
