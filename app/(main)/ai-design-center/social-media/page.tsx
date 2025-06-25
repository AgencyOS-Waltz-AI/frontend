'use client'

import React from 'react'

export default function SocialMediaPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Social Media</h1>
      <div className="bg-white rounded-lg shadow-sm p-4">
        {/* Image Assets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {/* Placeholder for image assets */}
          {[1, 2, 3, 4].map((item) => (
            <div 
              key={item} 
              className="aspect-square bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center"
            >
              <p className="text-gray-400 text-sm">Asset {item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
