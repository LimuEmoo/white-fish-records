
import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const SocialsSection: React.FC = () => {
    return (
        <footer id="socials" className="bg-zinc-900 py-12">
            <div className="container mx-auto px-6 text-center text-gray-400">
                <div className="flex justify-center space-x-6 mb-6">
                    {SOCIAL_LINKS.map(social => (
                        <a 
                            key={social.name} 
                            href={social.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label={social.name}
                            className="text-gray-400 hover:text-white transition-transform duration-300 hover:scale-110"
                        >
                            {social.icon}
                        </a>
                    ))}
                </div>
                <p>&copy; {new Date().getFullYear()} White Fish Records. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default SocialsSection;
