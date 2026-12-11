/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export default function Logo({ className = '', iconOnly = false }: LogoProps) {
  const { language } = useLanguage();
  
  return (
    <div className={`flex items-center gap-[6px] sm:gap-3 select-none ${className}`}>
      {/* Brand Icon SVG */}
      <svg 
        viewBox="0 0 100 132" 
        className="w-[30px] h-[38px] sm:w-10 sm:h-13 shrink-0 transition-transform duration-300 group-hover:scale-105"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top Loop: B - Teal */}
        <path 
          d="M 27 51 L 27 28 C 27 16, 37 14, 50 14 C 63 14, 72 22, 72 33 C 72 44, 63 51, 27 51"
          stroke="#095c5c" 
          strokeWidth="11" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        {/* Bottom Loop: Heart - Orange-brown */}
        <path 
          d="M 50 63 C 41 51, 27 54, 27 69 C 27 83, 38 93, 50 98 C 62 93, 73 83, 73 69 C 73 54, 59 51, 50 63 Z"
          stroke="#cc843c" 
          strokeWidth="11.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        {/* Leaf: Teal */}
        <path 
          d="M 40 80 C 45 81, 56 76, 57 67 C 51 67, 40 72, 40 80 Z"
          fill="#095c5c" 
        />
        {/* Leaf Rib Line: White */}
        <path 
          d="M 40 80 Q 48 75, 54 70" 
          stroke="#ffffff" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
        />
        {/* Bottom dot - Orange-brown */}
        <circle 
          cx="50" 
          cy="114" 
          r="6.5" 
          fill="#cc843c" 
        />
      </svg>

      {!iconOnly && (
        <div className="flex flex-col text-start leading-[1.1]" id="logo-brand-text">
          {/* بشرى */}
          <span className="font-display font-extrabold text-[17px] sm:text-xl text-[#095c5c] dark:text-teal-300 tracking-tight block leading-none">
            بُشرى
          </span>
          {/* BUSHRA */}
          <span className="font-sans font-black text-[9px] sm:text-[11px] text-[#095c5c] dark:text-teal-300 tracking-[0.1em] block mt-0.5 leading-none">
            BUSHRA
          </span>
          {/* منصة صحة الأسرة */}
          <span className="font-display font-medium text-[9px] text-[#095c5c] dark:text-teal-200 opacity-90 hidden sm:block mt-1">
            {language === 'ar' ? 'منصة صحة الأسرة' : 'Family Health Platform'}
          </span>
        </div>
      )}
    </div>
  );
}
