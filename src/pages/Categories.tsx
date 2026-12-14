import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchCategories } from '../api';
import { MousePointerClick, Layout, Box, Loader, ToggleRight, Navigation } from 'lucide-react';

interface Category {
  _id: string;
  name: string;
  description: string;
  icon: string;
}

const Categories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetchCategories();
        setCategories(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch categories. Please try again later.');
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
  const getCategoryIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'buttons':
        return <MousePointerClick strokeWidth={1.5} className="h-5 w-5 text-black" />;
      case 'cards':
        return <Layout strokeWidth={1.5} className="h-5 w-5 text-black" />;
      case 'forms':
        return <Box strokeWidth={1.5} className="h-5 w-5 text-black" />;
      case 'navigation':
        return <Navigation strokeWidth={1.5} className="h-5 w-5 text-black" />;
      case 'loaders':
        return <Loader strokeWidth={1.5} className="h-5 w-5 text-black" />;
      case 'toggles':
        return <ToggleRight strokeWidth={1.5} className="h-5 w-5 text-black" />;
      default:
        return <Box strokeWidth={1.5} className="h-5 w-5 text-black" />;
    }
  };
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Categories</h1>
        <p className="text-xl text-gray-600">
          Browse components by category to find exactly what you need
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
      ) : categories.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600">No categories found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
          {categories.map(category => (
            <Link 
              key={category._id}
              to={`/components?category=${category._id}`}
              className="bg-white sm:w-full max-w-fit rounded-lg border-2 mx-auto overflow-hidden transition-transform hover:shadow-lg hover:-translate-y-1"
            >
              <div className='p-2 pb-0'>
                <div className='flex flex-col items-center'>
                  <div className='flex flex-col bg-purple-100 h-80 w-80 rounded-lg'>
                    <div className='flex flex-row justify-between p-4 font-semibold'>
                      <p>{category.name}</p>
                      {getCategoryIcon(category.name)}
                    </div>
                    <div className='flex flex-grow p-4 text-3xl font-semibold text-left'>
                      <p className='mt-5 pr-8'>{category.description}</p>
                    </div>
                  </div>
                  <div className='flex flex-row w-full justify-between px-2 py-4'>
                    <div className='my-auto font-medium'>
                      {category.name}
                    </div>
                    <button className='bg-black rounded-3xl font-medium text-sm text-white px-3 py-2'>
                      Browse
                    </button>
                  </div>
                </div>
              </div>
              {/* <div className="p-8">
                <div className="flex flex-col items-center mb-6">
                  <div className="bg-purple-100 p-4 rounded-full mb-4">
                    {getCategoryIcon(category.name)}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 text-center">{category.name}</h3>
                </div>
                <p className="text-gray-600 text-center mb-6">{category.description}</p>
                <div className="text-center">
                  <span className="inline-block bg-purple-600 text-white px-4 py-2 rounded-lg">
                    Browse Components
                  </span>
                </div>
              </div> */}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;