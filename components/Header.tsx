
import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { NAV_LINKS, Logo } from '../constants';

interface HeaderProps {
    onNavigate: (page: Page) => void;
    onCartClick: () => void;
    cartCount: number;
}

const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
  </svg>
);

const WishlistIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
  </svg>
);

const CartIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
  </svg>
);


const Header: React.FC<HeaderProps> = ({ onNavigate, onCartClick, cartCount }) => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${isScrolled ? 'bg-ink-black/80 backdrop-blur-lg border-b border-graphite' : 'bg-transparent'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center space-x-8">
                        <button onClick={() => onNavigate('home')} className="flex-shrink-0 text-porcelain hover:text-ghost-glow transition-colors duration-200">
                           <Logo className="h-8 w-8" />
                           <span className="sr-only">Hoodie Ghost Home</span>
                        </button>
                        <nav className="hidden md:flex items-center space-x-6">
                            {NAV_LINKS.map(link => (
                                <button
                                    key={link.name}
                                    onClick={() => onNavigate(link.page)}
                                    className="text-sm font-medium text-porcelain/80 hover:text-porcelain transition-colors duration-200"
                                >
                                    {link.name}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="p-2 text-porcelain/80 hover:text-porcelain transition-colors duration-200">
                            <SearchIcon className="h-6 w-6" />
                            <span className="sr-only">Search</span>
                        </button>
                         <button className="p-2 text-porcelain/80 hover:text-porcelain transition-colors duration-200 hidden sm:block">
                            <WishlistIcon className="h-6 w-6" />
                            <span className="sr-only">Wishlist</span>
                        </button>
                        <button onClick={onCartClick} className="relative p-2 text-porcelain/80 hover:text-porcelain transition-colors duration-200">
                            <CartIcon className="h-6 w-6" />
                            <span className="sr-only">Shopping Cart</span>
                             {cartCount > 0 && (
                                <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-ghost-glow text-ink-black text-xs font-bold flex items-center justify-center transform translate-x-1/3 -translate-y-1/3">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
