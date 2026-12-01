
type Category = "ALL" | "ITEM" | "SKILL" | "SERVICE";

interface CategoryFilterProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
}

function CategoryFilter({
  selectedCategory,
  onCategoryChange
}: CategoryFilterProps) {

  const categories: Category[] = [
    "ALL",
    "ITEM",
    "SKILL",
    "SERVICE"
  ];

  return (
    <div className="category-filter">

      {categories.map((category) => (
        <button
          key={category}
          className={
            selectedCategory === category ? "active" : ""
          }
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}

    </div>
  );
}

export default CategoryFilter;
