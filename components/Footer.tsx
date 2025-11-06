
import React from 'react';
import { Page } from '../types';
import { Logo } from '../constants';

interface FooterProps {
    onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    return (
        <footer className="bg-graphite text-porcelain/70">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="md:col-span-2">
                        <h3 className="text-lg font-display text-porcelain font-semibold mb-4">Stay in the loop</h3>
                        <p className="text-sm mb-4">Get notified on new drops, exclusive sales, and behind-the-scenes content.</p>
                        <form className="flex items-center gap-2">
                            <input
                                type="email"
                                placeholder="your.email@example.com"
                                className="w-full bg-ink-black border border-porcelain/20 rounded-md py-2 px-3 text-sm placeholder-porcelain/40 focus:ring-2 focus:ring-ghost-glow focus:border-ghost-glow transition"
                            />
                            <button
                                type="submit"
                                className="bg-porcelain text-ink-black font-semibold text-sm px-4 py-2 rounded-md hover:bg-ghost-glow hover:text-ink-black transition-colors duration-300 whitespace-nowrap"
                            >
                                Sign Up
                            </button>
                        </form>
                    </div>
                    <div>
                        <h3 className="text-lg font-display text-porcelain font-semibold mb-4">Shop</h3>
                        <ul className="space-y-2 text-sm">
                            <li><button onClick={() => onNavigate('catalog')} className="hover:text-porcelain transition">Catalog</button></li>
                            <li><button onClick={() => onNavigate('drops')} className="hover:text-porcelain transition">Drops</button></li>
                            <li><button onClick={() => onNavigate('lookbook')} className="hover:text-porcelain transition">Lookbook</button></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-display text-porcelain font-semibold mb-4">Company</h3>
                         <ul className="space-y-2 text-sm">
                            <li><button onClick={() => onNavigate('about')} className="hover:text-porcelain transition">About</button></li>
                            <li><button onClick={() => onNavigate('support')} className="hover:text-porcelain transition">Support</button></li>
                            <li><button className="hover:text-porcelain transition">Terms of Service</button></li>
                            <li><button className="hover:text-porcelain transition">Privacy Policy</button></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-porcelain/20 flex flex-col sm:flex-row justify-between items-center text-sm">
                    <div className="flex items-center space-x-2 mb-4 sm:mb-0">
                        <Logo className="h-6 w-6" />
                        <span>© {new Date().getFullYear()} Hoodie Ghost. All Rights Reserved.</span>
                    </div>
                     <div className="flex items-center space-x-4">
                        <a href="#" className="hover:text-porcelain transition">Instagram</a>
                        <a href="#" className="hover:text-porcelain transition">Twitter</a>
                        <a href="#" className="hover:text-porcelain transition">TikTok</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
