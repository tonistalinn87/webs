import React, { useState, useCallback, useEffect } from 'react';
import { Page, Product, CartItem } from './types';
import { PRODUCTS } from './constants';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import CatalogPage from './components/CatalogPage';
import ProductDetailPage from './components/ProductDetailPage';
import PlaceholderPage from './components/PlaceholderPage';
import CartDrawer from './components/CartDrawer';
import ScrollToTopButton from './components/ScrollToTopButton';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('home');
    const [activeProduct, setActiveProduct] = useState<Product | null>(null);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [animationState, setAnimationState] = useState<'in' | 'out'>('out');

    const handleNavigate = useCallback((page: Page) => {
        window.scrollTo(0, 0);
        setCurrentPage(page);
        setActiveProduct(null);
    }, []);

    const handleViewProduct = useCallback((product: Product) => {
        window.scrollTo(0, 0);
        setActiveProduct(product);
        setCurrentPage('pdp');
    }, []);

    const toggleCart = useCallback(() => {
        setIsCartOpen(prev => !prev);
    }, []);

    useEffect(() => {
      document.body.style.overflow = isCartOpen ? 'hidden' : 'auto';
    }, [isCartOpen]);

    const addToCart = useCallback((product: Product, size: string, color: string) => {
        const id = `${product.id}-${size}-${color}`;
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { product, size, color, quantity: 1, id }];
        });
        setIsCartOpen(true);
    }, []);
    
    const updateQuantity = useCallback((itemId: string, newQuantity: number) => {
        setCart(prevCart => {
            if (newQuantity <= 0) {
                return prevCart.filter(item => item.id !== itemId);
            }
            return prevCart.map(item =>
                item.id === itemId ? { ...item, quantity: newQuantity } : item
            );
        });
    }, []);

    const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <HomePage onViewProduct={handleViewProduct} />;
            case 'catalog':
                return <CatalogPage onViewProduct={handleViewProduct} />;
            case 'pdp':
                if (activeProduct) {
                    return <ProductDetailPage product={activeProduct} addToCart={addToCart} onViewProduct={handleViewProduct} />;
                }
                // Fallback to catalog if no active product
                return <CatalogPage onViewProduct={handleViewProduct} />;
            case 'drops':
                return <PlaceholderPage title="Drops" message="Upcoming drops and release timelines will be announced here. Sign up for notifications." />;
            case 'lookbook':
                return <PlaceholderPage title="Lookbook" message="Explore our latest collections in styled editorial shoots." />;
            case 'about':
                return <PlaceholderPage title="About Us" message="Hoodie Ghost: Minimal style, maximum presence. Learn about our story, materials, and commitment to quality." />;
            case 'support':
                return <PlaceholderPage title="Support" message="Have questions? Find answers in our FAQ or contact us directly." />;
            default:
                return <HomePage onViewProduct={handleViewProduct} />;
        }
    };
    
    return (
        <div className="min-h-screen flex flex-col">
            <Header onNavigate={handleNavigate} onCartClick={toggleCart} cartCount={cartCount} />
            <main className="flex-grow pt-20">
                <div key={currentPage} className="animate-fade-in-up">
                    {renderPage()}
                </div>
            </main>
            <CartDrawer isOpen={isCartOpen} onClose={toggleCart} cartItems={cart} updateQuantity={updateQuantity} />
            <Footer onNavigate={handleNavigate} />
            <ScrollToTopButton />
        </div>
    );
};

export default App;