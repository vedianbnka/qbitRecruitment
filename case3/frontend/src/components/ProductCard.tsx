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

type Props = {
  product: Product;
};

const ProductCard = ({ product }: Props) => {
  return (
    <div className="relative group">
      {/* Image */}
      <img
        src={`http://localhost:3000/${product.photo}`}
        alt={product.name}
        className="w-full h-64 object-contain"
      />

      {/* Content */}
      <div className="mt-4 space-y-1">
        {/* Brand / Category placeholder */}
        <p className="text-sm font-semibold uppercase">{product.name}</p>
        {product.Category && (
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            {product.Category.name}
          </p>
        )}

        {/* Price */}
        <div className="flex gap-2 items-center">
          <span className="text-red-500 font-semibold">
            Rp{product.price.toLocaleString("id-ID")}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
