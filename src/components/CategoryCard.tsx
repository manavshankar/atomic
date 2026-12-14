import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  id: string;
  name: string;
  description: string;
  icon: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  id,
  name,
  description,
  icon,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:shadow-lg hover:-translate-y-1">
      <div className="p-6">
        <div className="flex items-center mb-4">
          <div className="bg-indigo-100 p-3 rounded-full">
            <img src={icon} alt={name} className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 ml-4">{name}</h3>
        </div>
        <p className="text-gray-600 mb-6">{description}</p>
        <Link 
          to={`/resources?category=${id}`}
          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium"
        >
          Browse Resources <ArrowRight className="h-4 w-4 ml-1" />
        </Link>
      </div>
    </div>
  );
};

export default CategoryCard;