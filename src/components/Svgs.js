import React from 'react';

export const MandalaOne = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
    <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="1" />
    <path d="M50 15 L55 35 L75 35 L60 50 L65 70 L50 60 L35 70 L40 50 L25 35 L45 35 Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="2" />
    <circle cx="50" cy="50" r="4" fill="currentColor" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
      <circle key={i} cx={50 + 40 * Math.cos(angle * Math.PI / 180)} cy={50 + 40 * Math.sin(angle * Math.PI / 180)} r="2" fill="currentColor" />
    ))}
  </svg>
);

export const MandalaTwo = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 5 C 75 5, 95 25, 95 50 C 95 75, 75 95, 50 95 C 25 95, 5 75, 5 50 C 5 25, 25 5, 50 5 Z" stroke="currentColor" strokeWidth="2" />
    <path d="M50 15 Q 65 35 50 50 Q 35 35 50 15" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.2" />
    <path d="M50 85 Q 65 65 50 50 Q 35 65 50 85" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.2" />
    <path d="M15 50 Q 35 65 50 50 Q 35 35 15 50" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.2" />
    <path d="M85 50 Q 65 65 50 50 Q 65 35 85 50" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.2" />
    <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="2" />
    <circle cx="50" cy="50" r="5" fill="currentColor" />
  </svg>
);

export const MandalaThree = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="20" width="60" height="60" stroke="currentColor" strokeWidth="2" transform="rotate(45 50 50)" />
    <rect x="20" y="20" width="60" height="60" stroke="currentColor" strokeWidth="2" />
    <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="2" />
    <circle cx="50" cy="50" r="18" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
    <path d="M50 35 L55 45 L65 50 L55 55 L50 65 L45 55 L35 50 L45 45 Z" fill="currentColor" />
  </svg>
);

export const MandalaFour = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="1" />
    <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="3" />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
      <line key={i} x1="50" y1="50" x2={50 + 42 * Math.cos(angle * Math.PI / 180)} y2={50 + 42 * Math.sin(angle * Math.PI / 180)} stroke="currentColor" strokeWidth="1" />
    ))}
    <circle cx="50" cy="50" r="20" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="2" />
    <circle cx="50" cy="50" r="10" fill="currentColor" />
  </svg>
);

export const NatarajaSVG = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Abstract Nataraja / Dancer Representation */}
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" />
    {/* Flames circle */}
    {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320, 340].map((angle, i) => (
      <path key={i} d={`M${50 + 45 * Math.cos(angle * Math.PI / 180)} ${50 + 45 * Math.sin(angle * Math.PI / 180)} Q ${50 + 50 * Math.cos((angle+10) * Math.PI / 180)} ${50 + 50 * Math.sin((angle+10) * Math.PI / 180)} ${50 + 45 * Math.cos((angle+20) * Math.PI / 180)} ${50 + 45 * Math.sin((angle+20) * Math.PI / 180)}`} stroke="currentColor" strokeWidth="1.5" />
    ))}
    {/* Dancer abstract figure */}
    <path d="M50 25 Q 55 35 50 45" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M50 45 Q 40 55 45 75" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M50 45 Q 60 50 70 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M50 45 Q 40 40 30 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="50" cy="20" r="4" fill="currentColor" />
    <path d="M45 75 L 35 80" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M60 65 L 75 60" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
