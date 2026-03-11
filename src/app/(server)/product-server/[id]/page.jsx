import useFetchProduct from "@/hook/useFetchProduct";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

async function SingleServerProduct({ params }) {
  const { id } = await params;
  const { fetchProduct } = useFetchProduct();
  const product = await fetchProduct(id);

  console.log("Dynamic Server Route");

  return (
    <div className="flex min-h-screen justify-center items-center">
      <ProductCard product={product} type={"server"} />
    </div>
  );
}

export default SingleServerProduct;
