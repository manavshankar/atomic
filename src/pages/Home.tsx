import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ComponentCard from '../components/ComponentCard';
import { fetchComponents, fetchCategories, likeComponent } from '../api';
import { ArrowRight, ArrowUpRightIcon } from 'lucide-react';
import { CategoryCard, CategoryIcon } from '@/components/ui/atomic/shared';
import { Button } from '@/components/ui/button';

interface Component {
  liked: boolean;
  _id: string;
  title: string;
  html: string;
  css: string;
  js?: string;
  category: {
    _id: string;
    name: string;
  };
  author: string;
  likes: {
    userId: string
  }[];
  views: number;
}

interface Category {
  _id: string;
  name: string;
  description: string;
  icon: string;
}

const Home: React.FC = () => {
  const [popularComponents, setPopularComponents] = useState<Component[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const userId = localStorage.getItem('Id') || "";

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [componentsRes, categoriesRes] = await Promise.all([
          fetchComponents(userId),
          fetchCategories()
        ]);

        // Sort components by likes to get the most popular ones
        const sortedComponents = componentsRes.data.sort((a: Component, b: Component) => b.likes?.length - a.likes?.length).slice(0, 6);
        setPopularComponents(sortedComponents);
        setCategories(categoriesRes.data);

        setLoading(false);
      } catch (err) {
        setError('Failed to fetch data. Please try again later.');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLike = async (likeBody: {
    userId: string,
    componentId: string
  }) => {
    try {
      const response = await likeComponent(likeBody);
      // Update the component in the state
      setPopularComponents(prevComponents =>
        prevComponents.map(component =>
          component._id === likeBody.componentId ? { ...component, likes: response.data.component.likes, liked: response.data.component.liked } : component
        )
      );
    } catch (error) {
      console.error('Error liking component:', error);
    }
  };

  return (
    <div>
      <Hero />

      {/* Popular Components Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="left-0 section-heading">
            <div>
              <div className="eyebrow">
                THE COMMUNITY’S FAVORITES
              </div>
              <h2>
                Popular Components<span className="section-dot">.</span>
              </h2>
              <p>Discover the most loved UI components from our collection</p>
            </div>
            <Link to="/components" className="text-link">
              View all components <ArrowUpRightIcon />
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-purple-600 border-r-transparent"></div>
              <p className="mt-4 text-gray-600">Loading components...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600">{error}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {popularComponents.map(component => (
                <ComponentCard
                  liked={component.liked}
                  key={component._id}
                  id={component._id}
                  title={component.title}
                  html={component.html}
                  css={component.css}
                  js={component.js}
                  category={component.category}
                  author={component.author}
                  likes={component.likes}
                  views={component.views}
                  onLike={handleLike}
                />
              ))}
            </div>
          )}

          <div className="section-end">
            <Button asChild variant="outline" size="lg">
              <Link to="/components">
                View All Components <ArrowRight/>
              </Link>
            </Button>
            <span>Find your next little detail.</span>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="category-bg">
        <div>
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-purple-600 border-r-transparent"></div>
              <p className="mt-4 text-gray-600">Loading categories...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600">{error}</p>
            </div>
          ) : (
             <section className="category-section">
              <div className="container section">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">A PLACE FOR EVERY IDEA</span>
                    <h2>
                      Browse by Category<span className="section-dot">.</span>
                    </h2>
                    <p>Find the perfect UI components for your project</p>
                  </div>
                  <Link to="/categories" className="text-link">
                    Explore categories <ArrowUpRightIcon />
                  </Link>
                </div>
                <div className="category-grid">
                  {categories.map((category) => (
                    <CategoryCard key={category._id} category={category} />
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;