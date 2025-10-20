import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const FindUs = () => {
    return (
        <div>
            <h1 className='font-bold mb-5'>Find Us</h1>
            <div className="join join-vertical flex">
                <button className="btn justify-start join-item"><FaFacebook></FaFacebook> Facebook</button>
                <button className="btn justify-start join-item"><FaTwitter></FaTwitter>Twitter</button>
                <button className="btn justify-start join-item"><FaInstagram></FaInstagram> Instagram</button>
            </div>
        </div>
    );
};

export default FindUs;