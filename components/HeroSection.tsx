import React from 'react';

const FishLogoIcon: React.FC = () => (
    <svg 
        viewBox="0 0 90 70" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        stroke="currentColor" 
        strokeWidth="1.5"
        strokeLinecap="round" 
        strokeLinejoin="round"
    >
        {/* Main Body + Tail */}
        <path d="M22,17.1C15,14,10,21.6,10.5,28.7c0.6,8.2-4.4,16.5,5.5,20.4L1,56.5l19.4-1.1c-5.4,5.9-1.1,14.6,6.5,10.6L50.4,45l22.4,12.9L89,70V53.5L66.1,41.9L49,27.5C44,18,33.5,10,25.5,12.1" />
        
        {/* Inner Mouth Line */}
        <path d="M11.5,47.8c-4.2-3.1-4.7-8.9-1.6-13.1" />
        
        {/* Eye */}
        <path d="M22.9,22.1c2.1,0,3.8,1.7,3.8,3.8" />
        
        {/* Spout */}
        <path d="M35.6,8.4c-0.5-1.5,0.4-3.1,1.9-3.6s3.1,0.4,3.6,1.9" />
        <path d="M41.9,6.7c-0.1-1.6,1.1-2.9,2.7-3c1.6-0.1,2.9,1.1,3,2.7" />
        <path d="M40.2,11.3c0.8-1.4,2.6-1.9,4-1.1c1.4,0.8,1.9,2.6,1.1,4" />
    </svg>
);


const HeroSection: React.FC = () => {
    return (
        <section className="h-screen flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-zinc-950 opacity-50 z-10"></div>
            <div 
                className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-zinc-950 to-fuchsia-900/20 animate-[pulse_10s_cubic-bezier(0.4,0,0.6,1)_infinite]"
            ></div>

            <div className="absolute inset-0 flex items-center justify-center z-0" aria-hidden="true">
                <div className="w-2/3 md:w-1/2 max-w-2xl text-white/5 animate-[pulse_8s_ease-in-out_infinite]">
                    <FishLogoIcon />
                </div>
            </div>

            <div className="text-center z-20 p-4">
                <h1 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter mb-4
                    bg-clip-text text-transparent bg-gradient-to-r from-gray-200 to-gray-500
                ">
                    Defining The
                </h1>
                <h1 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter
                    bg-clip-text text-transparent bg-gradient-to-r from-gray-200 to-gray-500
                ">
                    New Wave of Sound
                </h1>
            </div>
             <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
                <a href="#artists" aria-label="Scroll to artists section">
                    <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center p-1">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-[bounce_1.5s_infinite]"></div>
                    </div>
                </a>
            </div>
        </section>
    );
};

export default HeroSection;