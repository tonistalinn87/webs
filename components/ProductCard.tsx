
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
    product: Product;
    onViewProduct: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewProduct }) => {
    const hasSale = product.salePrice && product.salePrice < product.price;
    const isSoldOut = product.inventory === 0;

    return (
        <div className="group relative">
            <div className="relative overflow-hidden rounded-lg aspect-[3/4] bg-graphite">
                <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-custom-ease group-hover:scale-105"
                />
                 <div className="absolute inset-0 bg-ink-black/20 group-hover:bg-ink-black/40 transition-colors duration-300"></div>
                 {product.badges.length > 0 && (
                     <div className="absolute top-3 left-3 flex flex-col gap-2">
                         {product.badges.map(badge => (
                             <span
                                 key={badge}
                                 className={`px-3 py-1 text-xs font-bold rounded-full text-ink-black ${
                                     badge === 'SOLD OUT' ? 'bg-porcelain/80' : 
                                     badge === 'LOW STOCK' ? 'bg-yellow-400' :
                                     'bg-ether-mint'
                                 }`}
                             >
                                 {badge}
                             </span>
                         ))}
                     </div>
                 )}
            </div>
            <div className="mt-4">
                <h3 className="text-base font-semibold text-porcelain truncate">{product.title}</h3>
                <p className="text-sm text-porcelain/70">{product.subtitle}</p>
                <div className="flex items-baseline gap-2 mt-1">
                    {hasSale && (
                        <p className="text-base font-semibold text-ether-mint">₹{product.salePrice?.toLocaleString('en-IN')}</p>
                    )}
                    <p className={`text-base font-semibold ${hasSale ? 'line-through text-porcelain/50' : 'text-porcelain'}`}>
                        ₹{product.price.toLocaleString('en-IN')}
                    </p>
                </div>
            </div>
            <button
                onClick={() => onViewProduct(product)}
                className="absolute inset-0"
                aria-label={`View ${product.title}`}
            />
        </div>
    );
};

export default ProductCard;
