"use client";

import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Calendar, User } from 'lucide-react';
import { usePageContent } from '@/components/SiteContentProvider';
import blogContent from '@/content/pages/blog';

const Blog = () => {
  const c = usePageContent("blog", blogContent);
  const defaultArticles = blogContent.articles;

  return (
    <div className="marketing-page">
      <div className="hero-stage max-w-7xl mx-auto px-4 pt-12 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {c.hero.titleStart}<span className="text-accent">{c.hero.titleHighlight}</span>{c.hero.titleEnd}
          </h1>
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
            {c.hero.subtitle}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted" size={20} />
              <Input 
                placeholder={c.search.placeholder}
                className="pl-10"
              />
            </div>
            <Button variant="default" className="bg-accent hover:bg-accent-hover">
              {c.search.buttonText}
            </Button>
          </div>

          <div className="flex flex-wrap gap-3">
            {c.categories.map((category, index) => (
              <Button 
                key={index}
                variant={index === 0 ? "default" : "outline"}
                size="sm"
                className={index === 0 ? "bg-accent hover:bg-accent-hover" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {c.articles.map((article, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={article.coverImage || defaultArticles[index % defaultArticles.length].coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {article.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
                  {article.title}
                </h3>
                <p className="text-foreground-muted mb-4">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-foreground-muted">
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <User size={16} />
                    <span>{article.author}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
