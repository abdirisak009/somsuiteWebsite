const blogContent = {
  hero: {
    titleStart: "Tech ",
    titleHighlight: "Blog",
    titleEnd: "",
    subtitle: "Insights, trends, and innovations in technology",
  },
  search: {
    placeholder: "Search articles...",
    buttonText: "Search",
  },
  categories: ["All", "Networking", "Cloud", "Security", "Innovation"],
  articles: [
    {
      title: "The Future of Cloud Computing in Enterprise",
      excerpt:
        "Explore the latest trends in cloud computing and how they're transforming business operations.",
      category: "Cloud",
      date: "November 1, 2025",
      author: "Tech Team",
      coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
    },
    {
      title: "5 Essential Network Security Best Practices",
      excerpt: "Learn how to protect your network infrastructure from modern cyber threats.",
      category: "Security",
      date: "October 28, 2025",
      author: "Security Team",
      coverImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop",
    },
    {
      title: "AI and Automation: Transforming IT Operations",
      excerpt: "Discover how AI is revolutionizing the way we manage IT infrastructure.",
      category: "Innovation",
      date: "October 25, 2025",
      author: "Innovation Team",
      coverImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
    },
  ],
};

export type BlogContent = typeof blogContent;
export default blogContent;
