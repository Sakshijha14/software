import React from 'react';
import BlogCard from './BlogCard';

const Blog = () => {
  return (
    <div className="pt-15 pb-16">
      <div className="text-center">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-blue-700 dark:text-pink-500 uppercase">
          Latest Blogs
        </h1>
        <h2 className="text-xl sm:text-2xl md:text-4xl mt-2 font-bold text-black dark:text-white">
          Read Our Latest Insights from <br /> Our Blog Posts
        </h2>
      </div>

      {/* ✅ Single grid for all blog cards */}
      <div className="w-[80%] mt-16 mx-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        <BlogCard image="/images/b1.png" title="Expert Advice for Growing Your Digital Presence" />
        <BlogCard image="/images/b2.png" title="Data-Driven Strategies & Case Studies Success" />
        <BlogCard image="/images/b3.png" title="The Complete SED Blog for Digital Success" />
      </div>
    </div>
  );
};

export default Blog;
