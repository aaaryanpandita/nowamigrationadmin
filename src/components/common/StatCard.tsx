import React from "react";

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle }) => {
  return (
    <div className="
      bg-[#0F0F0F] 
      border border-[#4AFFB1]/20 
      rounded-2xl 
      p-6 
      shadow-lg 
      hover:shadow-[#4AFFB1]/20 
      transition-all 
      duration-300 
      hover:border-[#4AFFB1]/40
      hover:scale-[1.02]
    ">
      <h3 className="text-gray-400 text-sm mb-2 tracking-wide">
        {title}
      </h3>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-[#4AFFB1]">{value}</span>
        {subtitle && <span className="text-gray-400 text-sm">{subtitle}</span>}
      </div>
    </div>
  );
};

export default StatCard;
