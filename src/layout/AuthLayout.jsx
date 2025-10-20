import React from 'react';
import NavBar from '../components/NavBar';
import { Outdent } from 'lucide-react';

const AuthLayout = () => {
    return (
        <div>
           <div className=' bg-gray-200 min-h-screen '>
           <header className='w-11/12 mx-auto py-5'>
                 <NavBar></NavBar>
           </header>
           <main>
               <Outdent></Outdent>
           </main>
        </div>
        </div>
    );
};

export default AuthLayout;