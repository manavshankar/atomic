import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Eye, Tag, User } from 'lucide-react';
import { fetchComponentById, likeComponent } from '../api';
import ComponentPreview from '../components/ComponentPreview';
import CodeBlock from '../components/CodeBlock';

interface Component {
  _id: string;
  liked:boolean;
  title: string;
  description: string;
  html: string;
  css: string;
  js?: string;
  category: {
    _id: string;
    name: string;
  };
  author: string;
  likes:number;
  views: number;
  tags: string[];
  createdAt: string;
}

const ComponentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>() || "" ;
  const [component, setComponent] = useState<Component | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const userId = localStorage.getItem("Id") || "";
  
  useEffect(() => {
    const fetchComponent = async () => {
      try {
        setLoading(true);
        const response = await fetchComponentById(id as string);
        setComponent(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch component details. Please try again later.');
        setLoading(false);
      }
    };
    
    if (id) {
      fetchComponent();
    }
  }, [id]);
  
  const handleLike = async () => {

    if (!component || !component._id) return;
    
    try {
      const response = await likeComponent({userId :userId, componentId: component._id});
      setComponent(prev => prev ? { ...prev, likes: response.data.likeCount, liked:response.data.liked } : null);
    } catch (error) {
      console.error('Error liking component:', error);
    }
  };
  
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-purple-600 border-r-transparent"></div>
        <p className="mt-4 text-gray-600">Loading component details...</p>
      </div>
    );
  }
  
  if (error || !component) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-red-600">{error || 'Component not found'}</p>
        <Link to="/components" className="mt-4 inline-block text-purple-600 hover:text-purple-800">
          <ArrowLeft className="inline h-4 w-4 mr-1" /> Back to Components
        </Link>
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/components" className="inline-flex items-center text-purple-600 hover:text-purple-800 mb-8">
        <ArrowLeft className="h-4 w-4 mr-1" /> Back to Components
      </Link>
      
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
          <div className='text-left'>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{component.title}</h1>
            <div className="flex items-center space-x-4 text-gray-600">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-1" />
                <span>{component.author}</span>
              </div>
              <div className="flex items-center">
                <Eye className="h-4 w-4 mr-1" />
                <span>{component.views} views</span>
              </div>
              <button 
                onClick={handleLike}
                className={`flex items-center ${component.liked ? 'text-red-500' : 'text-gray-600 hover:text-red-500'}`}
                disabled={component.liked}
              >
                {!component.liked ? <Heart className="h-4 w-4 mr-1" /> :<Heart fill='red' stroke='none' className="h-4 w-4 mr-1" />}
                <span>{component.likes} likes</span>
              </button>
            </div>
          </div>
          
          <Link 
            to={`/components?category=${component.category._id}`}
            className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm text-left"
          >
            {component.category.name}
          </Link>
        </div>
        
        <div className="prose max-w-none mb-8 text-left">
          <p className="text-lg text-gray-700">{component.description}</p>
        </div>
        
        {component.tags && component.tags.length > 0 && (
          <div className="mb-8 text-left">
            <h3 className="text-lg font-medium text-gray-900 mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {component.tags.map(tag => (
                <Link 
                  key={tag} 
                  to={`/components?tag=${tag}`}
                  className="inline-flex items-center bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm"
                >
                  <Tag className="h-3 w-3 mr-1" /> {tag}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Component Preview */}
      <div className='border border-gray-200 rounded-lg p-6 flex items-center justify-center min-h-[100px]'>
        <ComponentPreview 
          html={component.html}
          css={`${component.css}`}
          js={component.js}
          parentClass={`${component._id}`}
        />
      </div>
      
      {/* Code Blocks */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Code</h2>
        
        <CodeBlock 
          code={component.html}
          language="html"
          title="HTML"
        />
        
        <CodeBlock 
          code={component.css}
          language="css"
          title="CSS"
        />
        
        {component.js && (
          <CodeBlock 
            code={component.js}
            language="javascript"
            title="JavaScript"
          />
        )}
      </div>
      
      <div className="bg-purple-50 rounded-lg p-8 text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Want to create your own component?</h2>
        <p className="text-gray-600 mb-6">
          Share your UI creations with the community and help others build beautiful interfaces.
        </p>
        <Link 
          to="/create" 
          className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg"
        >
          Create a Component
        </Link>
      </div>
    </div>
  );
};

export default ComponentDetail;