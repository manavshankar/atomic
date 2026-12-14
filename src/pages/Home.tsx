import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ComponentCard from '../components/ComponentCard';
import { fetchComponents, fetchCategories, likeComponent } from '../api';
import { Layout, Palette, Box, Loader, MousePointerClick, ToggleRight } from 'lucide-react';

interface Component {
  liked:boolean;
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
    userId : string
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

  popularComponents.map(component=>{
    console.log(component.liked);
  })

  const handleLike = async (likeBody :{
    userId :string,
    componentId : string
  }) => {
    try {
      const response = await likeComponent(likeBody);
      // Update the component in the state
      setPopularComponents(prevComponents => 
        prevComponents.map(component => 
          component._id === likeBody.componentId ? { ...component, likes: response.data.component.likes, liked:response.data.component.liked } : component
        )
      );
    } catch (error) {
      console.error('Error liking component:', error);
    }
  };

  const getCategoryIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'buttons':
        return <MousePointerClick className="h-8 w-8 text-purple-600" />;
      case 'cards':
        return <Layout className="h-8 w-8 text-purple-600" />;
      case 'forms':
        return <Box className="h-8 w-8 text-purple-600" />;
      case 'loaders':
        return <Loader className="h-8 w-8 text-purple-600" />;
      case 'toggles':
        return <ToggleRight className="h-8 w-8 text-purple-600" />;
      default:
        return <Palette className="h-8 w-8 text-purple-600" />;
    }
  };

  return (
    <div>
      <Hero />
      
      {/* Popular Components Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Popular Components</h2>
            <p className="mt-4 text-xl text-gray-600">
              Discover the most loved UI components from our collection
            </p>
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
                  liked = {component.liked}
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
          
          <div className="mt-12 text-center">
            <Link 
              to="/components" 
              className="inline-block bg-primary hover:bg-primary/90 text-black font-medium px-6 py-3 rounded-3xl"
            >
              View All Components
            </Link>
          </div>
        </div>
      </section>
      
      {/* Categories Section */}
      <section className="py-16 category-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Browse by Category</h2>
            <p className="mt-4 text-xl text-gray-600">
              Find the perfect UI components for your project
            </p>
          </div>
          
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.map(category => (
                <Link 
                  key={category._id}
                  to={`/components?category=${category._id}`}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center">
                    <div className="bg-primary/10 p-3 rounded-full">
                      {getCategoryIcon(category.name)}
                    </div>
                    <div className='text-left'>
                      <h3 className="text-md font-semibold text-gray-800 ml-4">{category.name}</h3>
                      <p className="text-gray-600 text-sm text-left ml-4">{category.description}</p>
                    </div>
                  </div>
                  
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;