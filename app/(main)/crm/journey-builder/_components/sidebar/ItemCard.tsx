import React from 'react';

// Define the types to accept either trigger item or action/rule item
interface ItemCardProps {
  item: {
    id: string;
    label: string;
    icon: JSX.Element;
  }
}

export const ItemCard = ({ item }: ItemCardProps) => {
  // Dots menu icon
  const DotsMenu = () => (
    <div className="text-gray-400">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="5" cy="12" r="2" fill="currentColor" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <circle cx="19" cy="12" r="2" fill="currentColor" />
      </svg>
    </div>
  );

  return (
    <li
      draggable
      className="cursor-grab rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm hover:bg-gray-50 flex items-center justify-between"
    >
      <div className="flex items-center gap-3">
        {item.icon}
        <span className="font-medium">{item.label}</span>
      </div>
      <DotsMenu />
    </li>
  );
};