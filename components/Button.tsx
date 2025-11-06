
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = "px-8 py-3 rounded-md font-bold text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-ink-black disabled:opacity-50 disabled:cursor-not-allowed";

  const variantClasses = {
    primary: 'bg-ghost-glow text-ink-black hover:bg-ether-mint focus:ring-ether-mint',
    secondary: 'bg-porcelain text-ink-black hover:bg-porcelain/80 focus:ring-porcelain',
    outline: 'bg-transparent border-2 border-porcelain/50 text-porcelain/80 hover:border-porcelain hover:text-porcelain focus:ring-porcelain',
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
