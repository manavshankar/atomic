import React, { useState, useEffect, useRef } from 'react';
import {
  Pen,
  Plus,
  Trash,
  Camera,
  LogOut
} from 'lucide-react';
import { useAuth } from '@clerk/clerk-react';
import { deleteUpload, fetchComponentsByUser, fetchProfile, signUpload, updateUser } from '../api';
import supabase from '../supabase/supabaseClient'
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ComponentGrid } from '@/components/ui/atomic/shared';
import { UIComponent } from '@/types';


interface userData {
  "_id": string,
  "clerkUserId": string,
  "fullName": string,
  "username": string,
  "email": string,
  "avatar": string,
  "bio": string,
  "likes": number,
  "components": string[],
  "savedComponents": string[],
  "followers": string[],
  "following": string[],
  "authProvider": string,
  "createdAt": string,
  "__v": number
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


const Profile: React.FC = () => {
  const modalRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [modal, setOpenModal] = useState('0');
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<userData>({} as userData);
  const [userComponents, setUserComponents] = useState<UIComponent[]>([]);
  const token: any = localStorage.getItem("token");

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

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setOpenModal('0')
      }
    }
    if (modal) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [modal])

  useEffect(() => {
    const fetchData = async () => {
      if (!token) {
        console.log("No token found");
        return;
      }

      try {
        const response = await fetchProfile(token);
        const compRes = await fetchComponentsByUser(token);
        if (response?.data) {
          setUserData(response.data);
        } else {
          console.log("No data received from API");
        }
        if (compRes?.data) {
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

  const BUCKET = "atomic";
  const DEFAULT_AVATAR = "https://cdn-icons-png.flaticon.com/512/149/149071.png";
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const pathFromUrl = (url?: string) =>
    url?.includes(marker) ? decodeURIComponent(url.split(marker)[1]) : null;

  // inside the component:
  const { getToken } = useAuth();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
      alert("Please choose an image under 2 MB.");
      return;
    }
    try {
      const token = (await getToken()) ?? "";
      const ext = file.name.split(".").pop() || "png";
      const { data: signed } = await signUpload(ext, token);

      const { error } = await supabase.storage
        .from(BUCKET)
        .uploadToSignedUrl(signed.path, signed.token, file, { contentType: file.type });
      if (error) throw error;

      const avatarUrl = supabase.storage.from(BUCKET).getPublicUrl(signed.path).data.publicUrl;
      await updateUser({ clerkUserId: userData.clerkUserId, avatar: avatarUrl });

      // Only after the new file is saved, remove the old one
      const oldPath = pathFromUrl(userData.avatar);
      if (oldPath) await deleteUpload(oldPath, token).catch(console.error);

      setUserData((prev) => ({ ...prev, avatar: avatarUrl }));
    } catch (err) {
      console.error("Error during file upload or user update:", err);
    } finally {
      setOpenModal("0");
    }
  };

  const handleDelete = async () => {
    try {
      const token = (await getToken()) ?? "";
      const oldPath = pathFromUrl(userData.avatar);
      if (oldPath) await deleteUpload(oldPath, token);
      await updateUser({ clerkUserId: userData.clerkUserId, avatar: DEFAULT_AVATAR });
      setUserData((prev) => ({ ...prev, avatar: DEFAULT_AVATAR }));
    } catch (err) {
      console.error(err);
    } finally {
      setOpenModal("0");
    }
  };


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-slate-800 animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="container page">
      <div className="profile-cover" aria-hidden="true">
        <span>✳</span>
      </div>
      <div className="profile-header">
        <div className="relative -mt-20 md:mt-0">
          {userData?.avatar ? 
          <img
            src={userData?.avatar}
            className="profile-avatar object-cover border-4 border-white"
          /> :
          <div className="profile-avatar" role="img">
            {userData?.fullName[0]}
          </div>}
          <div className='bg-black cursor-pointer shadow-lg border-2 p-1 rounded-full absolute bottom-0 right-3'
            onClick={() => {
              setOpenModal('1')
            }}
          >
            <Plus className='w-4 h-4 text-white' strokeWidth={2} />
          </div>
        </div>
        <div className="profile-details">
          <h1>{userData?.fullName}</h1>
          <p className="handle">@{userData?.username}</p>
          <p>
            {userData?.bio}
          </p>
        </div>
        <Button asChild variant="outline">
          <Link to="/">
            <LogOut />
            Sign out
          </Link>
        </Button>
        <Button asChild variant="outline"
          onClick={()=>setOpenModal('2')}
          title='Edit'
          className='mt-14.25 px-2'
        >
          <span>
            <Pen color='var(--color-foreground)'/>
          </span>
        </Button>
      </div>

      <div className="profile-stats">
        <div>
          <strong>{userData?.followers?.length || 0}</strong>
          <span>Followers</span>
        </div>
        <div>
          <strong>{userData?.following?.length || 0}</strong>
          <span>Following</span>
        </div>
        <div>
          <strong>{userData?.likes || 0}</strong>
          <span>Likes</span>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <span className="eyebrow">MADE WITH A LITTLE CURIOSITY</span>
          <h2>
            Recent Uploads<span className="section-dot">.</span>
          </h2>
        </div>
      </div>
      <ComponentGrid
        items={userComponents}
      />

      {/* Profile header */}
      <div >
        {modal == '1' && (
          <div
            ref={modalRef}
            className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg"
          >
            <Button onClick={handleDelete} variant="destructive">
              <Trash className='mr-2' />Delete
            </Button>
            <Button variant="secondary">
              <input
                onChange={handleFileChange}
                ref={fileRef}
                accept='image/*'
                type="file"
                className='absolute cursor-pointer left-0 right-0 top-0 bottom-0 opacity-0 mx-auto my-auto'
              />
              <Camera className='mr-2' />Import Picture
            </Button>
          </div>
        )}
        {modal == '2' && (
          <div
            ref={modalRef}
            className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg"
          >
            <div className='flex flex-col relative mx-auto justify-center w-full '>
              <label className='primary-foreground mb-2' htmlFor="name">Enter New Name :</label>
              <input id='name' type="text" className=' bg-[#09090b] text-white border p-3 border-[#454242]  rounded-2xl hover:bg-[#1a1919] transition-transform' />
            </div>
            <div className='flex flex-col relative mx-auto justify-center w-full '>
              <label className='primary-foreground mb-2' htmlFor="bio">Edit bio:</label>
              <input id='bio' type="text" className=' bg-[#09090b] text-white border p-3 border-[#454242]  rounded-2xl hover:bg-[#1a1919] transition-transform' />
            </div>
            <Button
              onClick={handleSubmit}
              variant="default"
            >
              Submit
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;