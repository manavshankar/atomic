import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, Code, SunMedium, Moon } from 'lucide-react';


interface ComponentCardProps {
  liked:boolean;
  id: string;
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
    userId :string,
  }[];
  views: number;
  onLike?: (likeBody :{
    userId :string,
    componentId : string
  }) =>void;
}

const ComponentCard: React.FC<ComponentCardProps> = ({
  liked,
  id,
  html,
  css,
  js,
  author,
  likes,
  views,
  onLike
}) => {
  const previewRef = useRef<HTMLDivElement>(null);

  const [theme,setTheme]=useState(false);

  useEffect(() => {
    if (previewRef.current) {
      // Create a style element for the CSS
      previewRef.current.classList.add(id);
      const style = document.createElement('style');
      style.textContent = `.class_${id} ${css} w-full h-full max-w-[400px] max-h-[300px] overflow-auto`;
      previewRef.current.appendChild(style);
      
      // Set the HTML content
      const container = document.createElement('div');
      container.innerHTML = html;
      previewRef.current.appendChild(container);
      
      // Add JavaScript if provided
      if (js) {
        try {
          // Use Function constructor to create a function from the string
          // This is safer than eval
          const executeJs = new Function(js);
          executeJs();
        } catch (error) {
          console.error('Error executing component JavaScript:', error);
        }
      }
      
      // Cleanup function
      return () => {
        if (previewRef.current) {
          previewRef.current.innerHTML = '';
        }
      };
    }
  }, [html, css, js]);

  const handleLike = async (e: React.MouseEvent) => {
    const componentId = id;
    const userId = localStorage.getItem('Id') || "";
    const likeB={
      userId,
      componentId
    }
    e.preventDefault();
    if (onLike) {
      onLike(likeB);
    }
  };

  return (
      <div className="rounded-lg overflow-hidden">
        <div className={`relative group min-h-[500px] rounded-lg grow shadow-md hover:shadow-lg hover:-translate-y-1 transition-transform overflow-hidden ${theme ? 'bg-[#313030]':'bg-gray-100' }  flex items-center justify-center p-4`}>
          <div ref={previewRef} className={`class_${id}`}></div>
          <Link to={`/components/${id}`} className="block">
            <div className="absolute bottom-4  right-4 text-xs transition-colors hover:bg-gray-200 xl:opacity-0 group-hover:opacity-100 flex items-center p-2 rounded-xl">
              <Code className="h-4 w-4 mr-1 text-slate-600" />
              <span className="font-medium text-slate-600">View Code</span>
            </div>
          </Link>
          <div 
            className='w-4 h-4 absolute top-5 right-5 cursor-pointer opacity-100 xl:opacity-0 group-hover:opacity-100'
            onClick={()=>setTheme(!theme)}
          >{theme ? <SunMedium color='white' strokeWidth={1}/> : <Moon strokeWidth={1}/>}</div>
        </div>
          <div className="py-4">
            <div className="flex justify-between items-center">
              <div>
                <p className='font-medium'>{author}</p>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <button 
                  onClick={handleLike}
                  className="flex items-center text-gray-600 hover:text-red-500"
                >
                  {
                    !liked ? <Heart className="h-4 w-4 mr-1" /> :<Heart fill='red' stroke='none' className="h-4 w-4 mr-1" />
                  }
                  <span>{likes?.length}</span>
                </button>
                <div className="flex items-center text-gray-600">
                  <Eye className="h-4 w-4 mr-1" />
                  <span>{views}</span>
                </div>
              </div>
            </div>
          </div>
      </div>
  );
};

export default ComponentCard;