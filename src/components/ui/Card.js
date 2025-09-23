import React from 'react';
import Icon from './Icon';

const Card = ({ title, value, icon, color = "bg-indigo-500", trend, className = "" }) => {
  const getTrendColor = (trend) => {
    if (!trend) return '';
    return trend.value > 0 ? 'text-green-500' : 'text-red-500';
  };

  const getTrendIcon = (trend) => {
    if (!trend) return null;
    return trend.value > 0 ? 'trendingUp' : 'trendingUp'; // You might want different icons
  };

  return (
    <div className={`card-gradient rounded-2xl p-6 shadow-sm border border-gray-100 hover-lift ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {trend && (
            <div className={`flex items-center mt-2 text-sm ${getTrendColor(trend)}`}>
              <Icon name={getTrendIcon(trend)} size={16} className="mr-1" />
              <span>{Math.abs(trend.value)}% {trend.period}</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon name={icon} className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
};

export default Card;