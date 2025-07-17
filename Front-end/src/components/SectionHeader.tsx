import React from 'react';

type SectionHeaderProps = {
  title: string;
  subtitle: string;
  color?: 'orange' | 'blue' | 'green';
};

const colorVariants = {
  orange: 'from-amber-400 to-orange-500',
  blue: 'from-blue-400 to-blue-500',
  green: 'from-green-400 to-green-500',
};

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, color = 'green' }) => (
  <div className={`bg-gradient-to-r ${colorVariants[color]} text-white p-6 rounded-xl`}>
    <h2 className="text-2xl font-bold mb-2 text-black">{title}</h2>
    <p className="text-white/90">{subtitle}</p>
  </div>
);

export default SectionHeader;
