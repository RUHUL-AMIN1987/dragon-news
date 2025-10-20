import React from 'react';
import classimg from '../assets/class.png'
import play from '../assets/playground.png'
import swim from '../assets/swimming.png'
const QZone = () => {
    return (
        <div className='bg-gray-100 p-5'>
            <h1 className='font-bold mb-5'>Q-Zone</h1>
            <img src={classimg} alt="" />
            <img src={play} alt="" />
            <img src={swim} alt="" />

        </div>
    );
};

export default QZone;