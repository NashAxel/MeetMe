'use client';

import { SkillCategory } from '@/types/students';

interface CategoryFilterProps {
  categories: SkillCategory[];
  selectedCategory: SkillCategory;
  onSelectCategory: (category: SkillCategory) => void;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelectCategory(cat)}
          className={`text-xs font-semibold px-4 py-2.5 rounded-xl transition whitespace-nowrap shadow-sm ${
            selectedCategory === cat
              ? 'bg-blue-600 text-white shadow-blue-200'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}