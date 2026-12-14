import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ComponentCard from '../components/ComponentCard';
import { fetchComponents, fetchCategories, likeComponent } from '../api';
import { Search, Filter, X } from 'lucide-react';

interface Component {
  liked:boolean
  _id: string;
  title: string;
  description : string;
  html: string;
  css: string;
  js?: string;
  category: {
    _id: string;
    name: string;
  };
  author: string;
  likes:{
    userId :string
  }[];
  views: number;
  tags: string[];
  createdAt : Date;
}

interface Category {
  _id: string;
  name: string;
}

const Components: React.FC = () => {
  const [components, setComponents] = useState<Component[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [availableTags, setAvailableTags] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const userId = localStorage.getItem("Id") || "";
  
  const location = useLocation();
  
  useEffect(() => {
    // Extract category from URL query params if present
    const queryParams = new URLSearchParams(location.search);
    const categoryParam = queryParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
    
    // Fetch components and categories
    const fetchData = async () => {
      try {
        setLoading(true);
        const [componentsRes, categoriesRes] = await Promise.all([
          fetchComponents(userId),
          fetchCategories()
        ]);
        setComponents(componentsRes.data);     
        setCategories(categoriesRes.data);
        
        // Extract all unique tags from components
        const tags = componentsRes.data.reduce((acc: string[], component: Component) => {
          component.tags?.forEach(tag => {
            if (!acc.includes(tag)) {
              acc.push(tag);
            }
          });
          return acc;
        }, []);
        
        setAvailableTags(tags);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch data. Please try again later.');
        setLoading(false);
      }
    };
    
    fetchData();
  }, [location.search]);
  
  // Filter components based on search term, category, and tags
  const filteredComponents = components.filter(component => {
    const matchesSearch = component.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          component.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory ? component.category._id === selectedCategory : true;
    
    const matchesTags = selectedTags.length > 0 
      ? selectedTags.every(tag => component.tags?.includes(tag))
      : true;
    
    return matchesSearch && matchesCategory && matchesTags;
  });
  
  // Sort components based on selected sort option
  const sortedComponents = [...filteredComponents].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    } else if (sortBy === 'popular') {
      return b.likes.length - a.likes.length;
    } else if (sortBy === 'views') {
      return b.views - a.views;
    }
    return 0;
  });
  
  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag) 
        : [...prev, tag]
    );
  };
  
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedTags([]);
  };
  
  const handleLike = async (likeBody :{
    userId :string,
    componentId : string
  }) => {
    try {
      const response = await likeComponent(likeBody);
      console.log(response);
      // Update the component in the state
      setComponents(prevComponents => 
        prevComponents.map(component => 
          component._id === likeBody.componentId ? { ...component, likes: response.data.component.likes, liked:response.data.isliked } : component
        )
      );
    } catch (error) {
      console.error('Error liking component:', error);
    }
  };
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">UI Components</h1>
        <p className="text-xl text-gray-600">
          Browse our collection of beautiful UI components for your next project
        </p>
      </div>
      
      {/* Search and Filters */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search components..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50"
          >
            <Filter className="h-5 w-5 mr-2" />
            Filters
          </button>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="newest">Newest</option>
            <option value="popular">Most Popular</option>
            <option value="views">Most Viewed</option>
          </select>
        </div>
        
        {showFilters && (
          <div className="text-left bg-gray-50 p-4 rounded-lg mb-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-medium">Filters</h3>
              <button
                onClick={clearFilters}
                className="text-sm text-secondary-foreground hover:text-purple-800 flex items-center"
              >
                <X className="h-4 w-4 mr-1" /> Clear all
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">Categories</h4>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="all-categories"
                      name="category"
                      checked={selectedCategory === ''}
                      onChange={() => setSelectedCategory('')}
                      className="h-4 w-4 appearance-none rounded-full border-[1px] border-black checked:bg-black"
                    />
                    <label htmlFor="all-categories" className="ml-2 text-gray-700">
                      All Categories
                    </label>
                  </div>
                  
                  {categories.map(category => (
                    <div key={category._id} className="flex items-center">
                      <input
                        type="radio"
                        id={category._id}
                        name="category"
                        checked={selectedCategory === category._id}
                        onChange={() => setSelectedCategory(category._id)}
                        className="h-4 w-4 appearance-none rounded-full border-[1px] border-black checked:bg-black"
                      />
                      <label htmlFor={category._id} className="ml-2 text-gray-700">
                        {category.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {availableTags.map(tag => (
                    <button
                      key={tag}
                      onClick={() => handleTagToggle(tag)}
                      className={`px-3 py-1 rounded-full text-sm ${
                        selectedTags.includes(tag)
                          ? 'bg-gray-700 text-gray-200'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Results */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-purple-600 border-r-transparent"></div>
          <p className="mt-4 text-gray-600">Loading components...</p>
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-600">{error}</p>
        </div>
      ) : sortedComponents.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600">No components found matching your criteria.</p>
          <button
            onClick={clearFilters}
            className="mt-4 text-purple-600 hover:text-purple-800"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <p className="mb-6 text-gray-600">
            Showing {sortedComponents.length} {sortedComponents.length === 1 ? 'component' : 'components'}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedComponents.map(component => (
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
                onLike={()=>handleLike({userId,componentId : component._id})}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Components;