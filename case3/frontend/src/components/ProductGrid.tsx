import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import ProductCard from "./ProductCard";
import api from "../lib/axios";

type Product = {
  id: number;
  name: string;
  price: number;
  photo: string;
  Category?: {
    id: number;
    name: string;
  };
};

const ProductGrid = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchParams] = useSearchParams();

  const categoryId = searchParams.get("categoryId");
  const maxPrice = searchParams.get("maxPrice");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const params: any = {};

        if (categoryId) {
          params.categoryId = categoryId;
        }

        if (maxPrice) {
          params.maxPrice = maxPrice;
        }

        const response = await api.get("/product", { params });
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, [categoryId, maxPrice]);

  return (
    <section>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
