import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ExternalLink, Download, Tag } from 'lucide-react';

interface Resource {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: {
    _id: string;
    name: string;
  };
  tags: string[];
  demoUrl?: string;
  downloadUrl?: string;
  createdAt: string;
}

const ResourceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [resource, setResource] = useState<Resource | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [relatedResources, setRelatedResources] = useState<Resource[]>([]);
  
  useEffect(() => {
    const fetchResource = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/api/resources/${id}`);
        setResource(response.data);
        
        // Fetch related resources from the same category
        if (response.data.category) {
          const relatedRes = await axios.get(`http://localhost:5000/api/resources/category/${response.data.category._id}`);
          // Filter out the current resource and limit to 3
          setRelatedResources(
            relatedRes.data
              .filter((r: Resource) => r._id !== id)
              .slice(0, 3)
          );
        }
        
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch resource details. Please try again later.');
        setLoading(false);
      }
    };
    
    if (id) {
      fetchResource();
    }
  }, [id]);
  
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-indigo-600 border-r-transparent"></div>
        <p className="mt-4 text-gray-600">Loading resource details...</p>
      </div>
    );
  }
  
  if (error || !resource) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-red-600">{error || 'Resource not found'}</p>
        <Link to="/resources" className="mt-4 inline-block text-indigo-600 hover:text-indigo-800">
          <ArrowLeft className="inline h-4 w-4 mr-1" /> Back to Resources
        </Link>
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/resources" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-8">
        <ArrowLeft className="h-4 w-4 mr-1" /> Back to Resources
      </Link>
      
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="h-96 bg-gray-200">
          <img 
            src={resource.imageUrl} 
            alt={resource.title} 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="p-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{resource.title}</h1>
              <Link 
                to={`/resources?category=${resource.category._id}`}
                className="inline-block bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm"
              >
                {resource.category.name}
              </Link>
            </div>
            
            <div className="flex gap-3">
              {resource.demoUrl && (
                <a 
                  href={resource.demoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
                >
                  <ExternalLink className="h-5 w-5 mr-2" /> View Demo
                </a>
              )}
              
              {resource.downloadUrl && (
                <a 
                  href={resource.downloadUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                >
                  <Download className="h-5 w-5 mr-2" /> Download
                </a>
              )}
            </div>
          </div>
          
          <div className="prose max-w-none mb-8">
            <p className="text-lg text-gray-700">{resource.description}</p>
          </div>
          
          {resource.tags && resource.tags.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {resource.tags.map(tag => (
                  <Link 
                    key={tag} 
                    to={`/resources?tag=${tag}`}
                    className="inline-flex items-center bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm"
                  >
                    <Tag className="h-3 w-3 mr-1" /> {tag}
                  </Link>
                ))}
              </div>
            </div>
          )}
          
          <div className="border-t border-gray-200 pt-6 text-sm text-gray-500">
            Added on {new Date(resource.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>
      
      {/* Related Resources */}
      {relatedResources.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedResources.map(related => (
              <div key={related._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="h-48 bg-gray-200">
                  <img 
                    src={related.imageUrl} 
                    alt={related.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{related.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{related.description}</p>
                  <Link 
                    to={`/resources/${related._id}`}
                    className="text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResourceDetail;