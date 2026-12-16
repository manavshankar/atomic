import React, { useState, useEffect } from 'react';
import { fetchCategories } from '../api';
import { CategoryCard, PageHeading } from '@/components/ui/atomic/shared';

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
  
  return (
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
      ) : categories.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600">No categories found.</p>
        </div>
      ) : (
        <main className="container page">
          <PageHeading
            eyebrow="FIND YOUR INSPIRATION"
            title="Categories"
            subtitle="Browse components by category to find exactly what you need"
          />
          <div className="category-page-grid">
            {categories.map((category) => (
              <CategoryCard key={category._id} category={category} expanded />
            ))}
          </div>
        </main>
      )}
    </div>
  );
};

export default Categories;