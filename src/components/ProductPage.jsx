import Link from "next/link";
import Card from "@/components/Card";

function ProductPage({ products, type }) {
  return (
    <div className="flex flex-wrap gap-5 justify-center">
      {products.map((product) => (
        <Link key={product.id} href={`/product-${type}/${product.id}`}>
          <Card key={product.id} data={product} />
        </Link>
      ))}
    </div>
  );
}

export default ProductPage;
