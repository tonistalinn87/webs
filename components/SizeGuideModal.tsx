
import React from 'react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
  </svg>
);

const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-ink-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-graphite rounded-lg shadow-2xl w-full max-w-2xl p-6 md:p-8 relative transform transition-all animate-fade-in-up"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-porcelain/80 hover:text-porcelain transition-colors">
          <CloseIcon className="w-6 h-6" />
        </button>
        <h2 className="font-display text-2xl font-bold text-porcelain mb-6">Hoodie Size Guide</h2>
        <p className="text-sm text-porcelain/70 mb-6">All measurements are in inches. Measure your best-fitting hoodie flat and compare.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-ink-black/50 text-porcelain/80">
              <tr>
                <th className="p-3 font-semibold">Size</th>
                <th className="p-3 font-semibold">Chest (Pit to Pit)</th>
                <th className="p-3 font-semibold">Length</th>
                <th className="p-3 font-semibold">Sleeve</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-porcelain/20">
              <tr>
                <td className="p-3 font-medium">XS</td>
                <td className="p-3">20"</td>
                <td className="p-3">26"</td>
                <td className="p-3">23"</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">S</td>
                <td className="p-3">21"</td>
                <td className="p-3">27"</td>
                <td className="p-3">23.5"</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">M</td>
                <td className="p-3">22"</td>
                <td className="p-3">28"</td>
                <td className="p-3">24"</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">L</td>
                <td className="p-3">23.5"</td>
                <td className="p-3">29"</td>
                <td className="p-3">24.5"</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">XL</td>
                <td className="p-3">25"</td>
                <td className="p-3">30"</td>
                <td className="p-3">25"</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">XXL</td>
                <td className="p-3">26.5"</td>
                <td className="p-3">31"</td>
                <td className="p-3">25.5"</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SizeGuideModal;
