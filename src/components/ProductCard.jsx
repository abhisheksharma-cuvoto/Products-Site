import Image from "next/image";
import Link from "next/link";

function ProductCard({ product, type }) {
  return (
    <div className="w-[60vw] flex flex-col gap-4 p-6 border border-zinc-800">
      <h1 className="text-3xl font-semibold">{product.title}</h1>
      <p>{product.description}</p>
      <h2 className="text-xl">Category: {product.category}</h2>
      <p className="text-lg">Price: ${product.price}</p>
      <p>Rating: {product.rating?.rate}</p>
      <div className="bg-white w-[300px] p-4">
        <Image
          src={product.image || null}
          alt={product.title}
          width={"300"}
          height={"200"}
        />
      </div>
      <Link href={`/product-${type}`}>
        <button className="px-4 py-2 mt-4 border hover:bg-zinc-900 cursor-pointer">
          Go Back
        </button>
      </Link>
    </div>
  );
}

export default ProductCard;
