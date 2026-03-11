"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import useFetchProduct from "@/hook/useFetchProduct";
import ProductCard from "@/components/ProductCard";

function SingleClientProduct() {
  const [product, setProduct] = useState({});
  const { id } = useParams();
  const { fetchClientProduct } = useFetchProduct();

  useEffect(() => {
    fetchClientProduct(id, setProduct);
  }, []);

  return (
    <div className="flex min-h-screen justify-center items-center">
      <ProductCard product={product} type={"client"} />
    </div>
  );
}

export default SingleClientProduct;
