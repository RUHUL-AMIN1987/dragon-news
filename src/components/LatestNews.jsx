import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex gap-6 items-center p-5 bg-gray-300'>
                 <p className='bg-[#D72050] p-2 text-white'>Latest</p>
            <Marquee className='flex gap-5 ' pauseOnHover={true}>
                <p className='text-[#403F3F] font-semibold'>Match Highlights: Germany vs Spain — Thrilling Draw Showcases European Football Brilliance!
                </p>
                <p className='text-[#403F3F] font-semibold'>Germany vs Spain: Intense Battle Ends Level After High-Tempo, Action-Packed Showdown!
                </p>
                <p className='text-[#403F3F] font-semibold'>Germany and Spain Share the Spoils in a Dramatic Clash Full of Skill, Passion & Late Drama!
                </p>
                <p className='text-[#403F3F] font-semibold'>Germany vs Spain — End-to-End Thriller Leaves Fans Breathless in Epic Football Encounter!
                </p>
            </Marquee>
        </div>
    );
};

export default LatestNews;