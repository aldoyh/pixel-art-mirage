import React from 'react';
import { LOGO_DATA_URL } from '../constants';

export const Logo: React.FC = () => {
  return (
    <div className="w-28 h-28 bg-transparent flex items-center justify-center">
      <img src={LOGO_DATA_URL} alt="إذاعة البحرين Logo" className="w-full h-full rounded-2xl shadow-lg"/>
    </div>
  );
};
