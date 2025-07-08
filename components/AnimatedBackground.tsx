import React from 'react';
import { LOGO_DATA_URL } from '../constants';

const AnimatedBackground: React.FC = () => {
  const items = Array.from({ length: 15 }); // Create 15 floating logos

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-slate-900" aria-hidden="true">
      <ul className="absolute inset-0 w-full h-full">
        {items.map((_, i) => {
          const style = {
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 80 + 40}px`, // size between 40px and 120px
            animationDelay: `${Math.random() * 20}s`,
            animationDuration: `${Math.random() * 20 + 15}s`, // duration between 15s and 35s
          };
          return (
            <li
              key={i}
              className="absolute block bottom-[-160px] animate-float opacity-0"
              style={style}
            >
              <img src={LOGO_DATA_URL} alt="" className="w-full h-auto" />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default AnimatedBackground;
