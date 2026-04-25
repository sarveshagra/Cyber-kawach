import React, { useState } from 'react';
import { blogPosts } from '../data/content';

const BlogCard = ({ post, onReadMore }) => {
  return (
    <div className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-primary-500/30 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500 transform hover:-translate-y-1">
      {/* Card Header */}
      <div className={`bg-gradient-to-r ${post.color} p-6 relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        <span className="text-5xl relative z-10 block">{post.icon}</span>
      </div>

      {/* Card Body */}
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-3">
          <span className="bg-primary-500/20 text-primary-300 text-xs font-medium px-3 py-1 rounded-full">
            {post.category}
          </span>
          <span className="text-gray-500 text-xs">{post.date}</span>
        </div>

        <h3 className="text-white font-bold text-lg mb-3 group-hover:text-primary-300 transition-colors">
          {post.title}
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          {post.summary}
        </p>

        <button
          onClick={() => onReadMore(post)}
          className="inline-flex items-center text-primary-400 hover:text-primary-300 text-sm font-medium transition-colors group/btn"
        >
          पूरा पढ़ें
          <svg className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

const BlogModal = ({ post, onClose }) => {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-cyber-dark border border-white/10 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`bg-gradient-to-r ${post.color} p-8 relative overflow-hidden`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors"
          >
            ✕
          </button>
          <span className="text-6xl block mb-4">{post.icon}</span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">{post.title}</h2>
        </div>
        <div className="p-6 md:p-8">
          <div className="flex items-center space-x-3 mb-6">
            <span className="bg-primary-500/20 text-primary-300 text-sm font-medium px-4 py-1.5 rounded-full">
              {post.category}
            </span>
            <span className="text-gray-500 text-sm">{post.date}</span>
          </div>
          <p className="text-gray-300 text-base leading-relaxed whitespace-pre-line">
            {post.content}
          </p>
        </div>
      </div>
    </div>
  );
};

const BlogSection = () => {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <section id="blog" className="bg-cyber-dark py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-2 mb-4">
            <span>📰</span>
            <span className="text-primary-300 text-sm font-medium">दैनिक सुरक्षा टिप्स</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            साइबर सुरक्षा{' '}
            <span className="bg-gradient-to-r from-cyber-accent to-primary-400 bg-clip-text text-transparent">
              ज्ञान कोश
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            हर दिन नई जानकारी पढ़ें और साइबर अपराधियों से एक कदम आगे रहें
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} onReadMore={setSelectedPost} />
          ))}
        </div>
      </div>

      {/* Modal */}
      <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />
    </section>
  );
};

export default BlogSection;
