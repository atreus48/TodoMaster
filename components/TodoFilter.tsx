
import React from 'react';
import { FilterType } from '../types';

interface TodoFilterProps {
  currentFilter: FilterType;
  onSetFilter: (filter: FilterType) => void;
}

const filters: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

const TodoFilter: React.FC<TodoFilterProps> = ({ currentFilter, onSetFilter }) => {
  return (
    <div className="flex space-x-4 font-bold">
      {filters.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => onSetFilter(value)}
          className={`transition-colors duration-200 ${
            currentFilter === value
              ? 'text-purple-600 dark:text-purple-400'
              : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default TodoFilter;
