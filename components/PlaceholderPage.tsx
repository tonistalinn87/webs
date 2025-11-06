
import React from 'react';

interface PlaceholderPageProps {
  title: string;
  message: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title, message }) => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-porcelain">{title}</h1>
        <p className="mt-4 text-lg text-porcelain/70">
          {message}
        </p>
      </div>
    </div>
  );
};

export default PlaceholderPage;
