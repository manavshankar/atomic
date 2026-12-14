import React, { useState, useEffect, useRef, RefObject } from 'react';
import { 
  Heart, 
  Users, 
  UserPlus,
  Grid,
  List,
  Pen,
  Plus,
  Trash,
  Camera
} from 'lucide-react';
import { SignOutButton} from '@clerk/clerk-react';
import { fetchComponentsByUser, fetchProfile, updateUser } from '../api';
import supabase from '../supabase/supabaseClient'
import ComponentCard from '../components/ProfileComponent';


const baseUrl = import.meta.env.VITE_BASEURL;


interface userData{
    "_id": string,
    "clerkUserId": string,
    "fullName": string,
    "username": string,
    "email": string,
    "avatar": string,
    "bio":string,
    "likes" : number,
    "components": string[],
    "savedComponents": string[],
    "followers": string[],
    "following": string[],
    "authProvider": string,
    "createdAt": string,
    "__v": number
}

interface updateData{
  "clerkUserId": string,
  "fullName": string,
  "avatar": string,
  "bio":string,
}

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

// Format large numbers with K/M suffix
const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

// Stats card component
const StatCard = ({ 
  icon, 
  label, 
  count 
}: { 
  icon: React.ReactNode, 
  label: string, 
  count: number 
}) => (
  <div className="stat-card flex items-center space-x-2">
    <div className="text-slate-500">{icon}</div>
    <div className="flex flex-col">
      <span className="text-lg font-semibold">{formatNumber(count)}</span>
      <span className="text-xs text-slate-500">{label}</span>
    </div>
  </div>
);


const Profile : React.FC = () => {
  const modalRef=useRef() as RefObject<HTMLDivElement>;
  const fileRef=useRef() as RefObject<HTMLInputElement>;
  const [modal,setOpenModal]=useState('0');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [loading, setLoading] = useState(true);
  const [userData, setUserData]=useState<userData>({} as userData);
  const [updateData, setUpdateData]=useState<updateData>({} as updateData);
  const [userComponents, setUserComponents] =useState<Component[]>([]);
  const token : any =localStorage.getItem("token");

  const fetchData = async () => {
    if (!token) {
      console.log("No token found");
      return;
    }

    try {
      const response = await fetchProfile(token); // Assume fetchProfile is working properly
      if (response?.data) {
        setUserData(response.data); // Store user data
      } else {
        console.log("No data received from API");
      }
    } catch (err) {
      console.log("Error fetching user data:", err);
    }
  };

  useEffect(()=>{
    const handleClickOutside = (event : MouseEvent)=>{
      if(modalRef.current && !modalRef.current.contains(event.target as Node)){
        setOpenModal('0')
      }
    }
    if (modal) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
  },[modal])

  useEffect(() => {
    const fetchData = async () => {
      if (!token) {
        console.log("No token found");
        return;
      }
  
      try {
        const response = await fetchProfile(token);
        const compRes =await fetchComponentsByUser(token);
        if (response?.data) {
          setUserData(response.data);
        } else {
          console.log("No data received from API");
        }
        if(compRes?.data){
          setUserComponents(compRes.data);
        }
      } catch (err) {
        console.log("Error fetching user data:", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async () => {
    try {
      const updateName = (document.getElementById('name') as HTMLInputElement).value.trim();
      const updateBio = (document.getElementById('bio') as HTMLInputElement).value.trim();

      if (updateName || updateBio) {
        const updatedData = {
          clerkUserId: userData.clerkUserId,
          fullName: updateName || userData.fullName,
          bio: updateBio || userData.bio,
        };

        setUserData((prevUser) => ({
          ...prevUser,
          fullName: updatedData.fullName,
          bio: updatedData.bio,
        }));
        const response = await updateUser(updatedData);
        console.log(response);
        await fetchData();
      } else {
        console.log('No updates were made to the name or bio.');
      }
    } catch (err) {
      console.error('Error during update:', err);
    } finally {
      setOpenModal('0');
    }
  };

  const handleDelete = async ()=>{
    try{
      const deleteFile=userData.avatar.split('uploads/')[1];
      const {error:deleteError} = await supabase.storage.from("uploads").remove([deleteFile]);
      console.error(deleteError);
      setUpdateData((prevData)=>({
        ...prevData,
        clerkUserId: userData.clerkUserId,
        avatar:"https://cdn-icons-png.flaticon.com/512/149/149071.png"
      }));
      setUserData((prevUser) => ({
        ...prevUser,
        avatar:"https://cdn-icons-png.flaticon.com/512/149/149071.png"
      }));
      const response = await updateUser(updateData);
      console.log(response);
      await fetchData();
    }
    catch(err){
      console.log(err);
    }
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      let file;
      let mimeType;
  
      if (e.target.files && e.target.files.length) {
        file = e.target.files[0];
        mimeType = file.type || 'application/octet-stream';
      }
  
      if (file) {
        const fileName = `userprofiles/${userData.username}_${new Date().getTime()}`;
        const deleteFile=userData.avatar.split('uploads/')[1];

        const {error:deleteError} = await supabase.storage.from("uploads").remove([deleteFile]);
        console.error(deleteError);

        const { data, error } = await supabase.storage.from("uploads").upload(fileName, file, {
          contentType: mimeType,
          upsert: true,
          cacheControl: '0',
        });
  
        if (error) {
          throw error; // Handle the error
        }
  
        console.log('Uploaded file path:', data?.fullPath);
  
        // Update the state with the new avatar URL
        const avatarUrl = `${baseUrl}${data?.fullPath}`;
        setUpdateData((prevData)=>({ ...prevData, avatar: avatarUrl, clerkUserId: userData.clerkUserId }));
        setUserData((prevUser) => ({
          ...prevUser,
          avatar: avatarUrl,
        }));
  
        // Now that the file is uploaded, update user data
        const updateResponse = await updateUser({
          avatar: avatarUrl,
          clerkUserId: userData.clerkUserId,
        });
        console.log('Update response:', updateResponse);
  
        // Fetch updated data (assuming fetchData is an async function)
        await fetchData();
      }
    } catch (err) {
      console.error('Error during file upload or user update:', err);
    }
    setOpenModal('0');
  };
  

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-slate-800 animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-white mt-5">
      {/* Cover photo */}
      <div className="w-full h-64 md:h-80 relative overflow-hidden border-b-2">
        <div className=" hero-gradient w-full h-full animate-blur-in"></div>
      </div>
      
      {/* Profile header */}
      <div className="max-w-5xl min-h-72 text-left mx-3 lg:mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 animate-fade-up bg-white bg-opacity-70 border-2 rounded-2xl backdrop-blur-xl">
        <div className="rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-end">
            <div className="relative flex-shrink-0 -mt-20 md:mt-0">
              <img 
                src={userData.avatar} 
                alt={userData.fullName} 
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-md profile-img"
              />
              <div className='bg-black cursor-pointer shadow-lg border-2 p-1 rounded-full absolute bottom-3 right-3'
                onClick={()=>{
                  setOpenModal('1')
                }}
              >
                <Plus className='w-4 h-4 text-white' strokeWidth={4}/>
              </div>
            </div>
            <div className="flex-grow mb-auto mt-3">
              <div className="flex flex-col md:flex-row  justify-between items-start md:items-center gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-display font-bold">{userData.fullName}</h1>
                  <p className="text-slate-500">{`@${userData.username}`}</p>
                </div>
                <div 
                  className="flex flex-row"
                >
                  <div onClick={()=>{
                    localStorage.removeItem("token");
                    localStorage.removeItem("Id")
                  }} className='px-6 py-2  bg-black rounded-xl text-white mr-5'>
                    <SignOutButton/>
                  </div>
                  <button 
                    onClick={()=>setOpenModal('2')}
                    title='Edit' className='border-2 p-2 rounded-xl border-black'>
                    <Pen/>
                  </button>
                </div>
              </div>
              <div className="my-4 text-slate-700 sm:h-8">{userData.bio=="" ? 
                <div className='border-2 border-dashed h-14 rounded-xl'>
                  <input type="text" placeholder='People would like to know you better!!'
                    className='p-2 text-gray-400 bg-transparent w-full h-full border-none focus:outline-none'/>
                </div>
                :
                userData.bio}
              </div>
            </div>
          </div>
          
          {/* Stats */}
          <div className="flex flex-wrap gap-4 mt-6 justify-start md:justify-center">
            <StatCard 
              icon={<Users size={18} />} 
              label="Followers" 
              count={userData.followers?.length || 0} 
            />
            <StatCard 
              icon={<UserPlus size={18} />} 
              label="Following" 
              count={userData.following?.length || 0} 
            />
            <StatCard 
              icon={<Heart size={18} />} 
              label="Likes" 
              count={userData.likes || 0} 
            />
          </div>
        </div>
        {modal=='1' && (
          <div 
            ref={modalRef}
            className='absolute z-30 flex flex-col bg-[#09090b] rounded-3xl h-[80%] w-[40%] left-0 right-0 top-0 bottom-0 mx-auto my-auto gap-10 justify-center shadow-xl'>
            <button
              onClick={handleDelete}
              className='flex flex-row relative justify-center bg-white hover:bg-[#fceeee] text-red-700 border border-[#454242] p-3 w-[80%] mx-auto rounded-2xl hover:scale-105 transition-transform '>
              <Trash className='mr-2'/>Delete
            </button>
            <button
              className='flex flex-row relative justify-center bg-[#09090b] text-white border border-[#454242] p-3 w-[80%] mx-auto rounded-2xl hover:bg-[#1a1919] hover:scale-105 transition-transform '>
                <input
                  onChange={handleFileChange}
                  ref={fileRef}
                  accept='image/*'
                  type="file" 
                  className='absolute cursor-pointer left-0 right-0 top-0 bottom-0 opacity-0 mx-auto my-auto'
                  />
                <Camera className='mr-2'/>Import Picture
            </button>
          </div>
        )}
        {modal=='2' && (
          <div 
            ref={modalRef}
            className='absolute z-30 flex flex-col bg-[#09090b] rounded-3xl h-full w-[40%] left-0 right-0 top-0 bottom-0 mx-auto my-auto gap-3 justify-center shadow-xl'>
              <div className='flex flex-col relative mx-auto justify-center w-[80%] '>
                <label className='text-white mb-2' htmlFor="name">Enter New Name :</label>
                <input id='name' type="text" className=' bg-[#09090b] text-white border p-3 border-[#454242]  rounded-2xl hover:bg-[#1a1919] transition-transform'/>
              </div>
              <div className='flex flex-col relative mx-auto justify-center w-[80%] '>
                <label className='text-white mb-2' htmlFor="bio">Edit bio:</label>
                <input id='bio' type="text" className=' bg-[#09090b] text-white border p-3 border-[#454242]  rounded-2xl hover:bg-[#1a1919] transition-transform'/>
              </div>
              <button
                onClick={handleSubmit}
                className='bg-white p-3 text-black w-[80%] mx-auto rounded-2xl font-bold'>
                Submit
              </button>
          </div>
        )}
      </div>
      
      {/* Content section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 my-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Recent Uploads</h2>
          <div className="flex space-x-2">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-slate-200' : 'hover:bg-slate-100'}`}
              aria-label="Grid view"
            >
              <Grid size={20} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-slate-200' : 'hover:bg-slate-100'}`}
              aria-label="List view"
            >
              <List size={20} />
            </button>
          </div>
        </div>
        
        <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3' : 'grid-cols-1'}`}>
          {userComponents.map((component, index) => (
            <div key={component._id} className="animate-scale-in h-1/2" style={{ animationDelay: `${0.1 * index}s` }}>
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
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;