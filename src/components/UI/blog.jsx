import React from "react";
import "./blog.css";

const BlogPosts = () => {
  const posts = [
    {
      id: 1,
      title: "Make Your Business More Profitable",
      img: "/images/img_1.jpg.webp",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.",
    },
    {
      id: 2,
      title: "Make Your Business More Profitable",
      img: "/images/img_2.jpg.webp",
      desc: "Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.",
    },
    {
      id: 3,
      title: "Make Your Business More Profitable",
      img: "/images/img_3.jpg.webp",
      desc: "Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta.",
    },
  ];

  return (
    <section className="blog-section">
      <h2 className="blog-heading">Blog Posts</h2>
      <div className="blog-container">
        {posts.map((post) => (
          <div className="blog-card" key={post.id}>
            <img src={post.img} alt={post.title} className="blog-img" />
            <div className="blog-content">
              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-desc">{post.desc}</p>
              <a href="#" className="blog-link">Continue Reading...</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogPosts;