import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';

interface CatalogPageProps {
    onViewProduct: (product: Product) => void;
}

const CatalogPage: React.FC<CatalogPageProps> = ({ onViewProduct }) => {
    const [filters, setFilters] = useState({
        size: 'all',
        color: 'all',
        sort: 'featured',
    });

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const filteredAndSortedProducts = useMemo(() => {
        let products = [...PRODUCTS];

        // Filter by size
        if (filters.size !== 'all') {
            products = products.filter(p => p.sizes.includes(filters.size));
        }

        // Filter by color
        if (filters.color !== 'all') {
            products = products.filter(p => p.colors.some(c => c.name.toLowerCase() === filters.color));
        }

        // Sort
        switch (filters.sort) {
            case 'price-asc':
                products.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
                break;
            case 'price-desc':
                products.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
                break;
            case 'newest':
                // Assuming order in PRODUCTS array is newest first
                products.reverse();
                break;
            default: // featured
                // Use default order
                break;
        }

        return products;
    }, [filters]);

    const allSizes = useMemo(() => Array.from(new Set(PRODUCTS.flatMap(p => p.sizes))), []);
    const allColors = useMemo(() => Array.from(new Set(PRODUCTS.flatMap(p => p.colors.map(c => c.name)))), []);


    const filterSelectClasses = "bg-graphite border border-porcelain/20 rounded-md py-2 px-3 text-sm focus:ring-2 focus:ring-ghost-glow focus:border-ghost-glow transition w-full sm:w-auto";

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <header className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-display font-bold">Catalog</h1>
                <p className="mt-2 text-porcelain/70">Explore the complete Hoodie Ghost collection.</p>
            </header>

            {/* Filters */}
            <div className="sticky top-20 bg-ink-black/80 backdrop-blur-md z-30 py-4 mb-8 border-b border-graphite">
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div className="flex gap-4">
                        <div>
                            <label htmlFor="size-filter" className="sr-only">Filter by size</label>
                            <select id="size-filter" name="size" value={filters.size} onChange={handleFilterChange} className={filterSelectClasses}>
                                <option value="all">All Sizes</option>
                                {allSizes.map(size => <option key={size} value={size}>{size}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="color-filter" className="sr-only">Filter by color</label>
                            <select id="color-filter" name="color" value={filters.color} onChange={handleFilterChange} className={filterSelectClasses}>
                                <option value="all">All Colors</option>
                                {allColors.map(color => <option key={color} value={color.toLowerCase()}>{color}</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                         <label htmlFor="sort-filter" className="sr-only">Sort products by</label>
                        <select id="sort-filter" name="sort" value={filters.sort} onChange={handleFilterChange} className={filterSelectClasses}>
                            <option value="featured">Sort by: Featured</option>
                            <option value="newest">Sort by: Newest</option>
                            <option value="price-asc">Sort by: Price (Low to High)</option>
                            <option value="price-desc">Sort by: Price (High to Low)</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12">
                {filteredAndSortedProducts.map(product => (
                    <ProductCard key={product.id} product={product} onViewProduct={onViewProduct} />
                ))}
            </div>
        </div>
    );
};

export default CatalogPage;