
import { Outlet} from 'react-router-dom';
import { SignIn, useAuth } from '@clerk/clerk-react';


const PrivateRoute = () => {
  const { isSignedIn } = useAuth();
  return isSignedIn ? <Outlet /> : <div className='flex h-screen w-full'><div className='items-center mx-auto my-auto'><SignIn/></div></div>;
};

export default PrivateRoute;