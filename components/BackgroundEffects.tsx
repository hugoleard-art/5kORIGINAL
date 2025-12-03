import React from 'react';

export const BackgroundEffects: React.FC = () => {
  // Increased density and varied positions for a fuller effect
  const numbers = [
    { val: '60', left: '5%', delay: '0s', duration: '20s', scale: '0.9', opacity: '0.04' },
    { val: '15', left: '15%', delay: '5s', duration: '25s', scale: '1.2', opacity: '0.03' },
    { val: '07', left: '25%', delay: '2s', duration: '22s', scale: '0.7', opacity: '0.05' },
    { val: '33', left: '40%', delay: '8s', duration: '30s', scale: '1.0', opacity: '0.02' },
    { val: '51', left: '55%', delay: '12s', duration: '26s', scale: '0.9', opacity: '0.04' },
    { val: '05', left: '70%', delay: '15s', duration: '24s', scale: '1.1', opacity: '0.03' },
    { val: '21', left: '85%', delay: '3s', duration: '28s', scale: '0.8', opacity: '0.05' },
    { val: '42', left: '95%', delay: '18s', duration: '23s', scale: '1.3', opacity: '0.02' },
    // Extra numbers for density
    { val: '09', left: '10%', delay: '10s', duration: '35s', scale: '0.6', opacity: '0.03' },
    { val: '59', left: '80%', delay: '7s', duration: '32s', scale: '0.7', opacity: '0.04' },
    { val: '22', left: '30%', delay: '20s', duration: '29s', scale: '0.8', opacity: '0.02' },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden h-full w-full">
      {/* Floating Numbers Layer */}
      {numbers.map((item, idx) => (
        <div
          key={idx}
          className="absolute font-bold text-white animate-float select-none font-mono mix-blend-overlay"
          style={{
            left: item.left,
            fontSize: `${4 * parseFloat(item.scale)}rem`,
            animationDelay: item.delay,
            animationDuration: item.duration,
            bottom: '-200px', // Start well below screen
            opacity: item.opacity
          }}
        >
          {item.val}
        </div>
      ))}
      
      {/* Light Flares/Bokeh for "Magic" feel */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-brand-orange/10 rounded-full blur-[80px] animate-pulse-slow delay-1000"></div>
    </div>
  );
};