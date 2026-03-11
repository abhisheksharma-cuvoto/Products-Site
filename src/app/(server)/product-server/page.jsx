import useFetchProduct from "@/hook/useFetchProduct";
import ProductPage from "@/components/ProductPage";
import Link from "next/link";

async function ProductServer() {
  const { fetchAllProducts } = useFetchProduct();
  const products = await fetchAllProducts();

  return (
    <div>
      <h1 className="text-4xl font-semibold text-center pt-10 pb-2">
        Products - <span className="text-red-500">Server</span> Side Rendering
      </h1>
      <div className="flex justify-center pb-10">
        <Link href={"/product-client"}>
          <button className="px-4 py-2 border hover:bg-zinc-800 cursor-pointer">
            Go to <span className="font-semibold">Product - Client</span>
          </button>
        </Link>
      </div>
      <ProductPage products={products} type={"server"} />
    </div>
  );
}

export default ProductServer;
