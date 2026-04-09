import Link from "next/link";


const BlogsPage = () => {

    const blogs = [
  {
    id: 1,
    title: "Getting Started with React",
    author: "Rabbi Hasan",
    date: "2026-04-01",
    category: "Web Development",
    description: "Learn the basics of React, components, props, and state to build modern web applications.",
    tags: ["React", "JavaScript", "Frontend"],
    readTime: "5 min",
    thumbnail: "https://example.com/images/react-blog.jpg"
  },
  {
    id: 2,
    title: "Mastering Tailwind CSS",
    author: "Ayesha Rahman",
    date: "2026-03-28",
    category: "CSS",
    description: "A complete guide to using Tailwind CSS for fast and responsive UI design.",
    tags: ["Tailwind", "CSS", "Design"],
    readTime: "7 min",
    thumbnail: "https://example.com/images/tailwind-blog.jpg"
  },
  {
    id: 3,
    title: "JavaScript ES6 Features You Should Know",
    author: "Imran Hossain",
    date: "2026-03-25",
    category: "Programming",
    description: "Explore essential ES6 features like arrow functions, destructuring, and modules.",
    tags: ["JavaScript", "ES6", "Coding"],
    readTime: "6 min",
    thumbnail: "https://example.com/images/js-blog.jpg"
  },
  {
    id: 4,
    title: "How to Deploy Your Website",
    author: "Nusrat Jahan",
    date: "2026-03-20",
    category: "Deployment",
    description: "Step-by-step guide to deploying your website using platforms like Netlify and Vercel.",
    tags: ["Deployment", "Netlify", "Vercel"],
    readTime: "4 min",
    thumbnail: "https://example.com/images/deploy-blog.jpg"
  }
];

    return (
        <div>
            <h2 className="text-3xl font-bold mb-4">Blogs</h2>

            {blogs.map(blog => 
                <div key={blog.id}> 
                    <h3 className="text-xl font-bold mb-2">{blog.title}</h3>
                    <Link href="/">Show Details</Link>
                </div>
            )}

        </div>
    );
};

export default BlogsPage;