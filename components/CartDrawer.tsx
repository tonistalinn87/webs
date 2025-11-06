
import React from 'react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  updateQuantity: (itemId: string, newQuantity: number) => void;
}

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
  </svg>
);

const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.067-2.09 1.02-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
  </svg>
);


const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, cartItems, updateQuantity }) => {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.salePrice ?? item.product.price) * item.quantity, 0);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-ink-black/50 z-50 transition-opacity duration-300" onClick={onClose}>
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-graphite shadow-2xl flex flex-col transform transition-transform duration-500 ease-custom-ease ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-porcelain/20">
          <h2 className="font-display text-2xl font-bold text-porcelain">Your Cart</h2>
          <button onClick={onClose} className="p-2 text-porcelain/80 hover:text-porcelain transition-colors">
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
            <p className="text-porcelain/70">Your cart is empty.</p>
            <button onClick={onClose} className="mt-4 bg-porcelain text-ink-black font-semibold text-sm px-6 py-3 rounded-md hover:bg-ghost-glow hover:text-ink-black transition-colors duration-300">
                Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-grow overflow-y-auto p-6 space-y-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-start space-x-4">
                  <img src={item.product.images[0]} alt={item.product.title} className="w-24 h-24 object-cover rounded-md" />
                  <div className="flex-grow">
                    <h3 className="font-semibold text-porcelain">{item.product.title}</h3>
                    <p className="text-sm text-porcelain/60">{item.size} / {item.color}</p>
                    <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-porcelain/20 rounded-md">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 text-porcelain/70 hover:text-porcelain">-</button>
                            <span className="px-2 text-sm">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 text-porcelain/70 hover:text-porcelain">+</button>
                        </div>
                        <p className="font-semibold">₹{(item.product.salePrice ?? item.product.price).toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                  <button onClick={() => updateQuantity(item.id, 0)} className="text-porcelain/50 hover:text-ether-mint transition-colors">
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="p-6 border-t border-porcelain/20 space-y-4">
                <div className="flex justify-between text-lg">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <p className="text-sm text-porcelain/60">Shipping and taxes calculated at checkout.</p>
                <button className="w-full bg-ghost-glow text-ink-black font-bold py-3 rounded-md hover:bg-ether-mint transition-colors duration-300">
                    Proceed to Checkout
                </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
