'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { BusinessModel } from '../data/businessModels';

interface BusinessCardProps {
  model: BusinessModel;
  index: number;
}

export default function BusinessCard({ model, index }: BusinessCardProps) {
  const [expandedExample, setExpandedExample] = useState<number | null>(null);

  const toggleExample = (idx: number) => {
    setExpandedExample(expandedExample === idx ? null : idx);
  };

  return (
    <div
      className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 mb-6 animate-slide-up hover:shadow-xl transition-shadow duration-300"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
          {index + 1}
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {model.category}
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            {model.description}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {model.examples.map((example, idx) => (
          <div
            key={idx}
            className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
          >
            <button
              onClick={() => toggleExample(idx)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-700 hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors duration-200 flex items-center justify-between text-left"
              aria-expanded={expandedExample === idx}
            >
              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                  {example.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {example.description}
                </p>
              </div>
              {expandedExample === idx ? (
                <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0 ml-2" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0 ml-2" />
              )}
            </button>

            {expandedExample === idx && (
              <div className="p-4 bg-white dark:bg-slate-800 animate-fade-in">
                {/* Key Features */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    Key Features
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {example.keyFeatures.map((feature, i) => (
                      <li key={i} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                        <span className="text-green-500 mt-0.5">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* UI/UX Considerations */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    UI/UX Considerations
                  </h4>

                  <div className="space-y-4">
                    {/* Responsive Design */}
                    <div>
                      <h5 className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">
                        📱 Responsive Design
                      </h5>
                      <ul className="space-y-1">
                        {example.uiuxConsiderations.responsiveDesign.map((item, i) => (
                          <li key={i} className="text-sm text-gray-700 dark:text-gray-300 pl-4 border-l-2 border-blue-200 dark:border-blue-800">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Accessibility */}
                    <div>
                      <h5 className="text-sm font-semibold text-green-600 dark:text-green-400 mb-2">
                        ♿ Accessibility (WCAG)
                      </h5>
                      <ul className="space-y-1">
                        {example.uiuxConsiderations.accessibility.map((item, i) => (
                          <li key={i} className="text-sm text-gray-700 dark:text-gray-300 pl-4 border-l-2 border-green-200 dark:border-green-800">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Navigation */}
                    <div>
                      <h5 className="text-sm font-semibold text-purple-600 dark:text-purple-400 mb-2">
                        🧭 Navigation
                      </h5>
                      <ul className="space-y-1">
                        {example.uiuxConsiderations.navigation.map((item, i) => (
                          <li key={i} className="text-sm text-gray-700 dark:text-gray-300 pl-4 border-l-2 border-purple-200 dark:border-purple-800">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Performance */}
                    <div>
                      <h5 className="text-sm font-semibold text-orange-600 dark:text-orange-400 mb-2">
                        ⚡ Performance
                      </h5>
                      <ul className="space-y-1">
                        {example.uiuxConsiderations.performance.map((item, i) => (
                          <li key={i} className="text-sm text-gray-700 dark:text-gray-300 pl-4 border-l-2 border-orange-200 dark:border-orange-800">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Visual Design */}
                    <div>
                      <h5 className="text-sm font-semibold text-pink-600 dark:text-pink-400 mb-2">
                        🎨 Visual Design
                      </h5>
                      <ul className="space-y-1">
                        {example.uiuxConsiderations.visualDesign.map((item, i) => (
                          <li key={i} className="text-sm text-gray-700 dark:text-gray-300 pl-4 border-l-2 border-pink-200 dark:border-pink-800">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Interactions */}
                    <div>
                      <h5 className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                        ✨ Micro-interactions & Animations
                      </h5>
                      <ul className="space-y-1">
                        {example.uiuxConsiderations.interactions.map((item, i) => (
                          <li key={i} className="text-sm text-gray-700 dark:text-gray-300 pl-4 border-l-2 border-indigo-200 dark:border-indigo-800">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* User Flow */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                    User Flow
                  </h4>
                  <div className="space-y-2">
                    {example.userFlow.map((flow, i) => (
                      <div key={i} className="text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-slate-700 p-3 rounded">
                        {flow}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Elements */}
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                    Key Interactive Elements
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {example.interactiveElements.map((element, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs rounded-full hover:scale-105 transition-transform duration-200"
                      >
                        {element}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
