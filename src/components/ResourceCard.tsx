import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Download } from 'lucide-react';

interface ResourceCardProps {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: {
    _id: string;
    name: string;
  };
  demoUrl?: string;
  downloadUrl?: string;
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  id,
  title,
  description,
  imageUrl,
  category,
  demoUrl,
  downloadUrl,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:shadow-lg hover:-translate-y-1">
      <div className="h-48 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800 truncate">{title}</h3>
          <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full">
            {category.name}
          </span>
        </div>
        <p className="text-gray-600 mb-4 line-clamp-2">{description}</p>
        <div className="flex justify-between items-center">
          <Link 
            to={`/resources/${id}`}
            className="text-indigo-600 hover:text-indigo-800 font-medium"
          >
            View Details
          </Link>
          <div className="flex space-x-2">
            {demoUrl && (
              <a 
                href={demoUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 text-gray-600 hover:text-indigo-600 transition-colors"
                title="View Demo"
              >
                <ExternalLink className="h-5 w-5" />
              </a>
            )}
            {downloadUrl && (
              <a 
                href={downloadUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 text-gray-600 hover:text-indigo-600 transition-colors"
                title="Download"
              >
                <Download className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;