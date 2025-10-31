'use client';

import React, { useState, useMemo } from 'react';
import { businessModels } from './data/businessModels';
import BusinessCard from './components/BusinessCard';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = useMemo(
    () => businessModels.map((model) => model.category),
    []
  );

  const filteredModels = useMemo(() => {
    let filtered = businessModels;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((model) => model.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (model) =>
          model.category.toLowerCase().includes(query) ||
          model.description.toLowerCase().includes(query) ||
          model.examples.some(
            (example) =>
              example.name.toLowerCase().includes(query) ||
              example.description.toLowerCase().includes(query) ||
              example.keyFeatures.some((feature) =>
                feature.toLowerCase().includes(query)
              )
          )
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-900 dark:to-slate-800">
      <Header
        onSearch={setSearchQuery}
        onCategoryFilter={setSelectedCategory}
        categories={categories}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Comprehensive Online Business Models
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explore an exhaustive catalog of browser-based business types with detailed
            UI/UX considerations, responsive design patterns, accessibility features, and
            implementation guidelines.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
              <span>{businessModels.length} Business Models</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-purple-500 rounded-full"></span>
              <span>
                {businessModels.reduce((acc, model) => acc + model.examples.length, 0)}{' '}
                Detailed Examples
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span>WCAG Compliant</span>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filter */}
          <div className="lg:col-span-1">
            <FilterPanel
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {filteredModels.length > 0 ? (
              <div className="space-y-6">
                {filteredModels.map((model, index) => (
                  <BusinessCard key={model.id} model={model} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No results found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Try adjusting your search or filter to find what you're looking for.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700 text-center text-gray-600 dark:text-gray-400">
          <p className="mb-2">
            Comprehensive guide to online business models with UI/UX best practices
          </p>
          <p className="text-sm">
            Featuring responsive design, WCAG accessibility, performance optimization, and
            modern interaction patterns
          </p>
        </footer>
      </main>
    </div>
  );
}
