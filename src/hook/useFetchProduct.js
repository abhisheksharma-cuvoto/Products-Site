export default function useFetchProduct() {
  let url = "https://fakestoreapi.com/products";

  async function fetchAllClientProducts(setProducts) {
    const data = await (await fetch(url)).json();

    setProducts(data);
  }

  async function fetchClientProduct(id, setProduct) {
    const data = await (await fetch(`${url}/${id}`)).json();

    setProduct(data);
  }

  async function fetchAllProducts() {
    return await (await fetch(url)).json();
  }

  async function fetchProduct(id) {
    return await (await fetch(`${url}/${id}`)).json();
  }

  return {
    fetchAllClientProducts,
    fetchAllProducts,
    fetchClientProduct,
    fetchProduct,
  };
}
