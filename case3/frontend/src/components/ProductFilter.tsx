import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import Category from "./Category";
import api from "../lib/axios";

type ICategory = {
  id: number;
  name: string;
};

const ProductFilter = () => {
  const [maxPrice, setMaxPrice] = useState<number>(300000);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [isOpenMobile, setIsOpenMobile] = useState(false);
  const [categories, setCategories] = useState<ICategory[]>([]);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/category");
        setCategories(res.data);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };

    fetchCategories();
  }, []);
  useEffect(() => {
    const categoryIdParam = searchParams.get("categoryId");
    const maxPriceParam = searchParams.get("maxPrice");

    setSelectedCategory(categoryIdParam ? Number(categoryIdParam) : null);

    setMaxPrice(maxPriceParam ? Number(maxPriceParam) : 300000);
  }, [searchParams]);

  return (
    <aside className="md:space-y-8">
      {/* Mobile Filter Header */}
      <button
        onClick={() => setIsOpenMobile(!isOpenMobile)}
        className="md:hidden flex items-center justify-between w-full py-4"
      >
        <span className="text-lg font-semibold">Filter</span>
        <span
          className={`text-sm transition-transform duration-200 ${
            isOpenMobile ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>

      {/* Filter Content */}
      <div
        className={`
          ${isOpenMobile ? "block" : "hidden"}
          md:block
          space-y-6
        `}
      >
        {/* Price */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Prices</h3>
          <p className="text-sm text-gray-600">
            Up to Rp{maxPrice.toLocaleString("id-ID")}
          </p>
          <input
            type="range"
            min={0}
            max={300000}
            step={1000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-gray-400"
          />
        </div>

        {/* Category */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold">Category</h3>
          <Category
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            onClick={() => {
              const params = new URLSearchParams();

              if (selectedCategory) {
                params.append("categoryId", String(selectedCategory));
              }

              params.append("maxPrice", String(maxPrice));

              navigate(`/?${params.toString()}`);
            }}
            className="px-4 py-2 text-sm font-medium bg-gray-800 text-white rounded"
          >
            Apply
          </button>
          <button
            onClick={() => {
              setSelectedCategory(null);
              setMaxPrice(300000);
              navigate("/");
            }}
            className="px-4 py-2 text-sm font-medium border border-gray-300 rounded"
          >
            Reset
          </button>
        </div>
      </div>
    </aside>
  );
};

export default ProductFilter;
