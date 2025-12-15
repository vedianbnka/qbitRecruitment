interface CategoryItem {
  id: number;
  name: string;
}

interface ICategoryProps {
  categories: CategoryItem[];
  selected: number | null;
  onSelect: (categoryId: number | null) => void;
}

const Category = ({ categories, selected, onSelect }: ICategoryProps) => {
  return (
    <>
      {/* MOBILE: Dropdown */}
      <div className="md:hidden">
        <select
          value={selected ?? ""}
          onChange={(e) =>
            onSelect(e.target.value ? Number(e.target.value) : null)
          }
          className="w-full border px-3 py-2 rounded"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {/* DESKTOP: List */}
      <div className="hidden md:block space-y-2">
        {categories.map((category) => {
          const isActive = selected === category.id;

          return (
            <button
              key={category.id}
              onClick={() =>
                onSelect(isActive ? null : category.id)
              }
              className={`
                w-full text-left py-3 transition
                ${
                  isActive
                    ? "border-b-2 border-black font-semibold text-lg"
                    : "border-b border-gray-300 text-gray-600 hover:text-black"
                }
              `}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </>
  );
};

export default Category;