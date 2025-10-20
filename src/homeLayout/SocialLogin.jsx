import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { IoLogoGithub } from 'react-icons/io';

const SocialLogin = () => {
    return (
        <div>
            <h2 className='font-bold mb-5'>Social Login</h2>
            <div className='space-y-2'>
                <button className='btn btn-outline w-full text-red-400'><FcGoogle size={25} /> Login With Google</button>
                <button className='btn btn-outline w-full'><IoLogoGithub size={25} />Login With Github</button>
            </div>
        </div>
    );
};

export default SocialLogin;