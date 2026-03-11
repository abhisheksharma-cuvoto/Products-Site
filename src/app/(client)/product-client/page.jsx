"use client";

import { useState, useEffect } from "react";
import useFetchProduct from "@/hook/useFetchProduct";
import ProductPage from "@/components/ProductPage";
import Link from "next/link";

function ProductClient() {
  const [products, setProducts] = useState([]);
  const { fetchAllClientProducts } = useFetchProduct();

  useEffect(() => {
    fetchAllClientProducts(setProducts);
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-semibold text-center pt-10 pb-4">
        Products - <span className="text-blue-500">Client</span> Side Rendering
      </h1>
      <div className="flex justify-center pb-10">
        <Link href={"/product-server"}>
          <button className="px-4 py-2 border hover:bg-zinc-800 cursor-pointer">
            Go to <span className="font-semibold">Product - Server</span>
          </button>
        </Link>
      </div>
      <ProductPage products={products} type={"client"} />
    </div>
  );
}

export default ProductClient;
