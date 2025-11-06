
import React, { useState } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import Button from './Button';
import ProductCard from './ProductCard';
import SizeGuideModal from './SizeGuideModal';

interface ProductDetailPageProps {
    product: Product;
    addToCart: (product: Product, size: string, color: string) => void;
    onViewProduct: (product: Product) => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, addToCart, onViewProduct }) => {
    const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
    const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
    const [mainImage, setMainImage] = useState(product.images[0]);
    const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

    const handleAddToCart = () => {
        addToCart(product, selectedSize, selectedColor);
    };

    const isSoldOut = product.inventory === 0;

    const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

    return (
        <>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Image Gallery */}
                <div className="flex flex-col gap-4">
                    <div className="aspect-[4/5] bg-graphite rounded-lg overflow-hidden">
                        <img src={mainImage} alt={`${product.title} main view`} className="w-full h-full object-cover transition-opacity duration-300" />
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {product.images.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setMainImage(img)}
                                className={`aspect-square bg-graphite rounded-md overflow-hidden ring-2 transition-all ${mainImage === img ? 'ring-ghost-glow' : 'ring-transparent hover:ring-ghost-glow/50'}`}
                            >
                                <img src={img} alt={`${product.title} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div>
                    <h1 className="text-4xl lg:text-5xl font-display font-bold">{product.title}</h1>
                    <p className="mt-2 text-lg text-porcelain/70">{product.subtitle}</p>

                    <div className="flex items-baseline gap-3 mt-4">
                        {product.salePrice && <p className="text-3xl font-bold text-ether-mint">₹{product.salePrice.toLocaleString('en-IN')}</p>}
                        <p className={`text-3xl font-bold ${product.salePrice ? 'line-through text-porcelain/50' : ''}`}>
                            ₹{product.price.toLocaleString('en-IN')}
                        </p>
                    </div>
                     <div className="flex items-center gap-2 mt-4 text-sm">
                        <div className="flex items-center gap-1 text-yellow-400">
                           {/* Star rating component placeholder */}
                           <span>★★★★☆</span> 
                        </div>
                        <span className="text-porcelain/70">{product.rating} ({product.reviewsCount} reviews)</span>
                    </div>

                    <div className="mt-8 space-y-6">
                        {/* Color Selector */}
                        <div>
                            <h3 className="text-sm font-medium">Color: <span className="font-bold">{selectedColor}</span></h3>
                            <div className="flex items-center gap-3 mt-2">
                                {product.colors.map(color => (
                                    <button
                                        key={color.name}
                                        onClick={() => setSelectedColor(color.name)}
                                        className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === color.name ? 'border-ghost-glow scale-110' : 'border-porcelain/30'}`}
                                        style={{ backgroundColor: color.hex }}
                                        aria-label={`Select color ${color.name}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Size Selector */}
                        <div>
                            <div className="flex justify-between items-baseline">
                                <h3 className="text-sm font-medium">Size: <span className="font-bold">{selectedSize}</span></h3>
                                <button onClick={() => setIsSizeGuideOpen(true)} className="text-sm text-ghost-glow hover:underline">Size Guide</button>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 mt-2">
                                {product.sizes.map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`px-4 py-2 rounded-md border text-sm font-medium transition-colors ${selectedSize === size ? 'bg-porcelain text-ink-black border-porcelain' : 'border-porcelain/30 hover:border-porcelain'}`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    
                    {/* Add to Cart Button */}
                    <div className="mt-8">
                        <Button onClick={handleAddToCart} disabled={isSoldOut} className="w-full">
                            {isSoldOut ? 'Sold Out' : 'Add to Cart'}
                        </Button>
                        {product.inventory < 5 && product.inventory > 0 && 
                            <p className="text-center text-yellow-400 font-bold text-sm mt-3 animate-pulse">Low Stock! Only {product.inventory} left.</p>
                        }
                    </div>

                    {/* Accordions */}
                    <div className="mt-8 border-t border-graphite">
                        {/* Placeholder for accordions */}
                        <div className="py-6 border-b border-graphite">
                            <h4 className="font-semibold text-porcelain">Details</h4>
                            <ul className="list-disc list-inside mt-2 text-sm text-porcelain/80 space-y-1">
                                <li>320 GSM Heavyweight Fleece</li>
                                <li>100% Cotton Body</li>
                                <li>Pre-shrunk to minimize shrinkage</li>
                                <li>Double-stitched construction</li>
                                <li>Made in India</li>
                            </ul>
                        </div>
                         <div className="py-6 border-b border-graphite">
                            <h4 className="font-semibold text-porcelain">Shipping & Returns</h4>
                            <p className="mt-2 text-sm text-porcelain/80">Free shipping on all orders over ₹2999. 30-day hassle-free returns.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Items */}
            <div className="mt-24">
                <h2 className="text-3xl font-display font-bold text-center mb-10">You Might Also Like</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
                    {relatedProducts.map(p => <ProductCard key={p.id} product={p} onViewProduct={onViewProduct} />)}
                </div>
            </div>
        </div>
        <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
        </>
    );
};

export default ProductDetailPage;
