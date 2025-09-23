import React from 'react';

const Chart = ({ type, data, title, className = "" }) => {
  const BarChart = () => (
    <div className="flex items-end justify-between h-48 pt-4 px-4">
      {data.map((item, index) => (
        <div key={index} className="flex flex-col items-center flex-1 mx-1">
          <div
            className="bg-gradient-to-t from-indigo-500 to-blue-400 rounded-t-lg w-full transition-all duration-300 hover:from-indigo-600 hover:to-blue-500"
            style={{ height: `${item.value}%` }}
          />
          <p className="text-xs mt-2 text-gray-600 font-medium">{item.label}</p>
        </div>
      ))}
    </div>
  );

  const PieChart = () => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let cumulative = 0;
    
    return (
      <div className="flex items-center justify-center space-x-8">
        <div className="relative w-40 h-40">
          <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
            {data.map((item, index) => {
              const start = cumulative;
              cumulative += (item.value / total) * 100;
              const end = cumulative;
              
              const startAngle = (start / 100) * 360;
              const endAngle = (end / 100) * 360;
              
              const largeArcFlag = end - start > 50 ? 1 : 0;
              
              const x1 = 50 + 40 * Math.cos((startAngle * Math.PI) / 180);
              const y1 = 50 + 40 * Math.sin((startAngle * Math.PI) / 180);
              const x2 = 50 + 40 * Math.cos((endAngle * Math.PI) / 180);
              const y2 = 50 + 40 * Math.sin((endAngle * Math.PI) / 180);
              
              return (
                <path
                  key={index}
                  d={`M50,50 L${x1},${y1} A40,40 0 ${largeArcFlag},1 ${x2},${y2} Z`}
                  fill={item.color}
                  className="transition-all duration-300 hover:opacity-80"
                />
              );
            })}
          </svg>
        </div>
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <div>
                <p className="text-sm font-medium text-gray-900">{item.label}</p>
                <p className="text-xs text-gray-500">{item.value}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 ${className}`}>
      <h3 className="font-bold text-lg text-gray-900 mb-6">{title}</h3>
      {type === 'bar' && <BarChart />}
      {type === 'pie' && <PieChart />}
    </div>
  );
};

export default Chart;