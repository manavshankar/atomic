import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, User, Atom} from 'lucide-react';
import { SignInButton, useUser } from "@clerk/clerk-react";
import axios from 'axios';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const {isSignedIn, user}=useUser();
  const [isOpen, setIsOpen] = useState(false);
  console.log(user);
  let storeId="";
  if(user){
    storeId=user.id.toString();
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isSignedIn && user) {
      axios.post("http://localhost:5000/api/user/register",{
        fullName : user?.fullName,
        clerkUserId : user?.id,
        username : user?.username,
        email : user?.emailAddresses[0].emailAddress,
        avatar : user?.imageUrl
      }).then(res => {
        localStorage.setItem("Id",res.data.userId);
        console.log("User saved:", res.data);
      }).catch(err => {
        console.error("Error saving user:", err);
      });
    }
  }, [isSignedIn, user]);
  
  localStorage.setItem("token",storeId);
  return (
      <header
      className={
        `fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300
        ${scrolled ? 'bg-background/80 backdrop-blur-md border-b' : 'bg-transparent' }`
      }
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="text-xl font-semibold flex items-center gap-2"
          >
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground rotate-12"><Atom strokeWidth={1.3}/></span>
            </div>
            <span className="animate-fade-in brand text-3xl font-medium">atomic</span>
          </Link>
  
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/components" className="nav-link">Components</Link>
            <Link to="/categories" className="nav-link">Categories</Link>
            <Link to="/about" className="nav-link">About</Link>
          </nav>
  
          {/* Desktop Right Side */}
          <div className="hidden md:flex items-center space-x-4">
            <div className='bg-black p-2 px-4 rounded-3xl text-white'>
              <SignInButton/>
            </div>
            <Link 
              to='/profile'
              className="rounded-full hover:bg-primary/10 transition-colors"
            >
              <User className="h-5 w-5" />
            </Link>
          </div>
  
          {/* Mobile Menu Button */}
          <button
            className="md:hidden" 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
  
        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden fixed inset-0 top-[72px] bg-white/95 backdrop-blur-sm z-40 animate-fade-in">
            <nav className="flex flex-col p-8 space-y-6">
              <Link to="/" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Home</Link>
              <Link to="/components" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Components</Link>
              <Link to="/categories" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Categories</Link>
              <Link to="/about" className="text-lg font-medium" onClick={() => setIsOpen(false)}>About</Link>
              <div className="border-t my-4"></div>
              <Link to="/signin" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Sign In</Link>
              <Link to="/profile" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Profile</Link>
            </nav>
          </div>
        )}
      </header>
    // <nav className="bg-white/80 bg-opacity-30 backdrop-blur-md fixed w-full z-20">
    //   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    //     <div className="flex justify-between h-16">
    //       <div className="flex items-center">
    //         <Link to="/" className="flex items-center space-x-2">
    //           <Code className="h-8 w-8" />
    //           <span className="font-bold text-xl">STUIDIO</span>
    //         </Link>
    //       </div>
          
    //       {/* Desktop menu */}
    //       <div className="hidden md:flex items-center space-x-4">
    //         <Link to="/" className="px-3 py-2 rounded-md hover:bg-purple-700 transition-colors">
    //           Home
    //         </Link>
    //         <Link to="/components" className="px-3 py-2 rounded-md hover:bg-purple-700 transition-colors flex items-center">
    //           <Layout className="h-4 w-4 mr-1" />
    //           Components
    //         </Link>
    //         <Link to="/categories" className="px-3 py-2 rounded-md hover:bg-purple-700 transition-colors flex items-center">
    //           <Box className="h-4 w-4 mr-1" />
    //           Categories
    //         </Link>
    //         <Link to="/about" className="px-3 py-2 rounded-md hover:bg-purple-700 transition-colors flex items-center">
    //           <Info className="h-4 w-4 mr-1" />
    //           About
    //         </Link>
    //         <Link to="/" className="ml-4 px-4 py-2 bg-white text-purple-600 rounded-md hover:bg-gray-100 transition-colors flex items-center font-medium">
    //           <SignInButton/>
    //         </Link>
    //         <Link to="/profile" className='p-2 rounded-full'>
    //           <img src={Url} alt="" className='w-10 h-10 rounded-full border-2 border-white' />
    //         </Link>
    //       </div>
          
    //       {/* Mobile menu button */}
    //       <div className="md:hidden flex items-center">
    //         <button
    //           onClick={() => setIsOpen(!isOpen)}
    //           className="inline-flex items-center justify-center p-2 rounded-md hover:bg-purple-700 focus:outline-none"
    //         >
    //           {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
    //         </button>
    //       </div>
    //     </div>
    //   </div>
      
    //   {/* Mobile menu */}
    //   {isOpen && (
    //     <div className="md:hidden">
    //       <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-purple-600">
    //         <Link 
    //           to="/" 
    //           className="block px-3 py-2 rounded-md hover:bg-purple-700 transition-colors"
    //           onClick={() => setIsOpen(false)}
    //         >
    //           Home
    //         </Link>
    //         <Link 
    //           to="/components" 
    //           className="block px-3 py-2 rounded-md hover:bg-purple-700 transition-colors"
    //           onClick={() => setIsOpen(false)}
    //         >
    //           Components
    //         </Link>
    //         <Link 
    //           to="/categories" 
    //           className="block px-3 py-2 rounded-md hover:bg-purple-700 transition-colors"
    //           onClick={() => setIsOpen(false)}
    //         >
    //           Categories
    //         </Link>
    //         <Link 
    //           to="/about" 
    //           className="block px-3 py-2 rounded-md hover:bg-purple-700 transition-colors"
    //           onClick={() => setIsOpen(false)}
    //         >
    //           About
    //         </Link>
    //         <Link 
    //           to="/create" 
    //           className="block px-3 py-2 rounded-md bg-white text-purple-600 transition-colors mt-4"
    //           onClick={() => setIsOpen(false)}
    //         >
    //           Create Component
    //         </Link>
    //       </div>
    //     </div>
    //   )}
    // </nav>
  );
};

export default Navbar;