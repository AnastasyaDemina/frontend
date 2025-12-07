import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook, faCheckCircle, faClock, faChartLine } from '@fortawesome/free-solid-svg-icons';
import '../../styles/global.css';

const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: 'Всего курсов',
      value: stats.totalCourses,
      icon: faBook,
      color: 'var(--primary)',
      delay: 0
    },
    {
      title: 'Завершено',
      value: stats.completedCourses,
      icon: faCheckCircle,
      color: 'var(--success)',
      delay: 0.1
    },
    {
      title: 'Часов потрачено',
      value: `${stats.hoursSpent} ч`,
      icon: faClock,
      color: 'var(--warning)',
      delay: 0.2
    },
    {
      title: 'Средний балл',
      value: `${stats.avgScore}%`,
      icon: faChartLine,
      color: 'var(--accent)',
      delay: 0.3
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: card.delay }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{card.title}</p>
              <h3 className="text-2xl font-bold mt-2">{card.value}</h3>
            </div>
            <div 
              className="p-3 rounded-full"
              style={{ backgroundColor: `${card.color}20` }}
            >
              <FontAwesomeIcon 
                icon={card.icon} 
                size="lg"
                style={{ color: card.color }}
              />
            </div>
          </div>
          <div className="mt-4">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ 
                  backgroundColor: card.color,
                  width: `${Math.min(100, (index + 1) * 25)}%`
                }}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (index + 1) * 25)}%` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsCards;