import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchCategories, createComponent } from '../api';
import ComponentPreview from '../components/ComponentPreview';
import {  Save, X } from 'lucide-react';
import { useUser } from '@clerk/clerk-react';
// import { validateHeaderValue } from 'http';

interface Category {
  _id: string;
  name: string;
}

const CreateComponent: React.FC = () => {
  const {user} = useUser();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [html, setHtml] = useState('');
  const [css, setCss] = useState('');
  const [js, setJs] = useState('');
  const [category, setCategory] = useState('');
  // const [tags, setTags] = useState('');
  const [parentClass,setParentClass]=useState('default')
  const [disTag,setDisTag] = useState<string[]>([]);
  const [inputTag,setInputTag]=useState('');
  const clerkUserId = localStorage.getItem("token");
  
  // For live preview
  const [previewHtml, setPreviewHtml] = useState('');
  const [previewCss, setPreviewCss] = useState('');
  const [previewJs, setPreviewJs] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetchCategories();
        setCategories(response.data);
      } catch (err) {
        setError('Failed to fetch categories. Please try again later.');
      }
    };
    
    fetchData();
  }, []);
  
  const updatePreview = () => {
    setPreviewHtml(html);
    setPreviewCss(css);
    setPreviewJs(js);
    setShowPreview(true);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !description || !html || !css || !category) {
      setError('Please fill in all required fields.');
      return;
    }
    
    try {
      setLoading(true);
      setError('');
      
      // const tagsArray = tags.split(',').map(tag => tag.trim()).filter(tag => tag);
      
      const newComponent = {
        clerkUserId,
        title,
        description,
        html,
        css,
        js: js || undefined,
        category,
        author: user?.username,
        tags: disTag
      };
      
      const response = await createComponent(newComponent);
      setSuccess(true);
      
      // Redirect to the new component page after a short delay
      setTimeout(() => {
        navigate(`/components/${response.data._id}`);
      }, 2000);
      const id = response.data._id.toString();
      setParentClass(id);
    } catch (err) {
      setError('Failed to create component. Please try again.');
      setLoading(false);
    }
  };
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Create a Component</h1>
        <p className="text-xl text-gray-600">
          Share your UI creations with the community
        </p>
      </div>
      
      {success ? (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-6">
          Component created successfully! Redirecting to your component page...
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      ) : null}
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <form onKeyDown={(e)=>{
            if(e.key==='Enter') e.preventDefault();
          }} onSubmit={handleSubmit} className="text-left bg-white rounded-lg shadow-md p-6">
            <div className="mb-4">
              <label htmlFor="title" className="block text-gray-700 font-semibold mb-2">
                Title
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onKeyDown={(e)=>e.stopPropagation()}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="e.g., Neon Glow Button"
                required
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="description" className="block text-gray-700 font-semibold mb-2">
                Description
              </label>
              <textarea
                id="description"
                value={description}
                onKeyDown={(e)=>e.stopPropagation()}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                rows={3}
                placeholder="Describe your component..."
                required
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="category" className="block text-gray-700 font-semibold mb-2">
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 appearance-none rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              >
                <option className='bg-white marker:bg-black' value="">Select a category</option>
                {categories.map(cat => (
                  <option className='bg-white' key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            {/* <div className="mb-4">
              <label htmlFor="tags" className="block text-gray-700 font-semibold mb-2">
                Tags (comma separated)
              </label>
              <input
                type="text"
                id="tags"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="e.g., button, hover, animation"
              />
            </div> */}
            <div className="mb-4">
              <label htmlFor="tags1" className="block text-gray-700 font-semibold mb-2">
                Tags
              </label>
              <div className='mb-3'>
                {disTag.map((tag)=>
                 { return (
                  <div className='bg-gray-200 inline rounded-xl p-1 text-sm ml-1'>
                      <div onClick={()=>{
                        setDisTag(prev=>prev.filter(str=> str!=tag));
                      }} className='font-semibold mr-1 inline cursor-pointer'><X className='inline w-3 h-3'/></div>
                      <p className='inline'>{tag}</p>
                  </div>
                 )}
                )}
              </div>
              <input
                type="text"
                id="tags1"
                value={inputTag}
                onChange={(e) => setInputTag(e.target.value)}
                onKeyDown={(e)=>{
                  if(e.key==='Enter'){
                    setDisTag((prev)=> [...prev,inputTag])
                    setInputTag("");
                  }
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="e.g., button, hover,"
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="html" className="block text-gray-700 font-semibold mb-2">
                HTML
              </label>
              <textarea
                id="html"
                value={html}
                onChange={(e) => setHtml(e.target.value)}
                onKeyDown={(e)=>e.stopPropagation()}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono"
                rows={5}
                placeholder="<button class='my-button'>Click me</button>"
                required
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="css" className="block text-gray-700 font-semibold mb-2">
                CSS
              </label>
              <textarea
                id="css"
                value={css}
                onChange={(e) => setCss(e.target.value)}
                onKeyDown={(e)=>e.stopPropagation()}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono"
                rows={8}
                placeholder=".my-button { ... }"
                required
              />
            </div>
            
            <div className="mb-6">
              <label htmlFor="js" className="block text-gray-700 font-semibold mb-2">
                JavaScript (optional)
              </label>
              <textarea
                id="js"
                value={js}
                onChange={(e) => setJs(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono"
                rows={5}
                placeholder="document.querySelector('.my-button').addEventListener('click', function() { ... });"
              />
            </div>
            
            <div className="flex justify-between">
              <button
                type="button"
                onClick={updatePreview}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                Preview
              </button>
              
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-primary text-black rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-purple-500 flex items-center"
              >
                {loading ? (
                  <>
                    <div className="h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" /> Save Component
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
        
        <div>
          {showPreview ? (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Preview</h2>
                <button
                  onClick={() => setShowPreview(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="border border-gray-200 rounded-lg p-6 flex items-center justify-center min-h-[300px]">
                <ComponentPreview
                  html={previewHtml}
                  css={previewCss}
                  js={previewJs}
                  parentClass={parentClass}
                />
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 p-6 flex flex-col items-center justify-center min-h-[300px]">
              <div className="text-center">
                <p className="text-gray-500 mb-4">Preview will appear here</p>
                <button
                  onClick={updatePreview}
                  className="px-4 py-2 bg-primary text-black rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  Generate Preview
                </button>
              </div>
            </div>
          )}
          
          <div className="mt-8 bg-purple-50 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Tips for Creating Great Components</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Keep your HTML, CSS, and JavaScript clean and well-formatted</li>
              <li>• Use descriptive class names that won't conflict with other styles</li>
              <li>• Add comments to explain complex parts of your code</li>
              <li>• Test your component in different browsers</li>
              <li>• Make your components responsive when possible</li>
              <li>• Use meaningful tags to help others find your component</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateComponent;