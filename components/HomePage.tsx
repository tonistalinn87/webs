
import React from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import Button from './Button';
import ProductCard from './ProductCard';

interface HomePageProps {
    onViewProduct: (product: Product) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onViewProduct }) => {
    const featuredProducts = PRODUCTS.slice(0, 6);

    return (
        <div className="space-y-16 md:space-y-24 pb-16">
            {/* Hero Section */}
            <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-center text-porcelain overflow-hidden">
                <div className="absolute inset-0 bg-ink-black z-0">
                    <img 
                        src="https://picsum.photos/seed/hero-bg/1920/1080" 
                        alt="Hoodie Ghost lifestyle"
                        className="w-full h-full object-cover opacity-30"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink-black via-ink-black/50 to-transparent"></div>
                <div className="relative z-10 p-4">
                    <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter">
                        Fade in. Stand out.
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-base md:text-lg text-porcelain/80">
                        Premium heavyweight hoodies. Minimal style, maximum presence.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button variant="primary" onClick={() => (window as any).scrollTo({ top: document.getElementById('featured')?.offsetTop, behavior: 'smooth' })}>
                            Shop Hoodies
                        </Button>
                        <Button variant="outline">
                            View Drop
                        </Button>
                    </div>
                </div>
            </section>
            
            {/* Marquee Strip */}
            <div className="relative flex overflow-hidden border-y-2 border-graphite py-4">
                <div className="flex animate-marquee whitespace-nowrap">
                    <span className="mx-8 text-sm font-semibold text-porcelain/70">Free shipping ₹2999+</span>
                    <span className="text-ghost-glow mx-8"> • </span>
                    <span className="mx-8 text-sm font-semibold text-porcelain/70">30-day returns</span>
                    <span className="text-ghost-glow mx-8"> • </span>
                    <span className="mx-8 text-sm font-semibold text-porcelain/70">Secure checkout</span>
                    <span className="text-ghost-glow mx-8"> • </span>
                </div>
                <div className="absolute top-0 flex animate-marquee whitespace-nowrap">
                    <span className="mx-8 text-sm font-semibold text-porcelain/70">Free shipping ₹2999+</span>
                    <span className="text-ghost-glow mx-8"> • </span>
                    <span className="mx-8 text-sm font-semibold text-porcelain/70">30-day returns</span>
                     <span className="text-ghost-glow mx-8"> • </span>
                    <span className="mx-8 text-sm font-semibold text-porcelain/70">Secure checkout</span>
                    <span className="text-ghost-glow mx-8"> • </span>
                </div>
            </div>

            {/* Featured Grid */}
            <section id="featured" className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-10">Featured Collection</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} onViewProduct={onViewProduct} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePage;
