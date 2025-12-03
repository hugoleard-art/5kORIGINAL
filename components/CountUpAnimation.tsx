import React, { useState, useEffect } from 'react';

interface CountUpAnimationProps {
  value: string;
  duration?: number;
  className?: string;
  prefix?: string;
}

export const CountUpAnimation: React.FC<CountUpAnimationProps> = ({ 
  value, 
  duration = 2000, 
  className = "",
  prefix = "R$ "
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  // Helper to parse "R$ 35.000.000,00" into 35000000.00
  const parseCurrency = (str: string): number => {
    // Remove non-numeric characters except comma
    const cleanStr = str.replace(/[^0-9,]/g, '').replace(',', '.');
    return parseFloat(cleanStr);
  };

  const targetValue = parseCurrency(value);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Ease out expo function for smoother landing
      const easeOutExpo = (x: number): number => {
        return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
      };

      const currentVal = targetValue * easeOutExpo(percentage);
      setDisplayValue(currentVal);

      if (progress < duration) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [targetValue, duration]);

  // Format back to Brazilian Currency format
  const formattedValue = displayValue.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  return (
    <span className={className}>
      {prefix}{formattedValue}
    </span>
  );
};