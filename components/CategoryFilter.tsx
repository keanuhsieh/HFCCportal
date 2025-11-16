import React from 'react';

type Categories = {
    all: string;
    core: string;
    platform: string;
    tool: string;
};

type Category = keyof Categories;

interface CategoryFilterProps {
    categories: Categories;
    activeCategory: Category;
    onSelectCategory: (category: Category) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ categories, activeCategory, onSelectCategory }) => {
    return (
        <div className="flex justify-center flex-wrap gap-3 mt-8">
            {/* FIX: Use a more explicit type assertion for Object.keys to ensure type safety. */}
            {(Object.keys(categories) as (keyof Categories)[]).map(key => {
                const isActive = activeCategory === key;
                return (
                    <button
                        key={key}
                        onClick={() => onSelectCategory(key)}
                        className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200
                            ${isActive
                                ? 'bg-[#2b3651] text-white shadow'
                                : 'bg-white text-slate-600 hover:bg-slate-200'
                            }`}
                    >
                        {categories[key]}
                    </button>
                );
            })}
        </div>
    );
};

export default CategoryFilter;