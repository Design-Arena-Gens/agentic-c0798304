'use client';

import React from 'react';
import { Filter } from 'lucide-react';

interface FilterPanelProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function FilterPanel({
  categories,
  selectedCategory,
  onCategoryChange,
}: FilterPanelProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 sticky top-20 animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-blue-600" />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Filter by Category
        </h2>
      </div>

      <div className="space-y-2">
        <button
          onClick={() => onCategoryChange('all')}
          className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-200 ${
            selectedCategory === 'all'
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md'
              : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
          }`}
        >
          All Categories
        </button>

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-200 ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md'
                : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
          About This Catalog
        </h3>
        <p className="text-xs text-gray-600 dark:text-gray-400">
          Comprehensive guide to online business models optimized for browser-based
          platforms with detailed UI/UX considerations.
        </p>
      </div>
    </div>
  );
}
