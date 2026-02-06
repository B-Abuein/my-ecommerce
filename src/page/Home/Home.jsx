import React, { useEffect, useState } from "react";
import HeroSlider from "../../components/HeroSlider";
import "./home.css";
import SlideProduct from "../../components/slideproducts/SlideProduct";
import SlideProductLoading from "../../components/slideproducts/SlideProductLoading";
import PageTransition from "../../components/PageTransition";

const categories = [
  "smartphones",
  "mobile-accessories",
  "sunglasses",
  "laptops",
  "tablets",
  "sports-accessories",
];
function Home() {
  const [products, setProducts] = useState({});
  const [loading, setLoaging] = useState(true);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (category) => {
            const res = await fetch(
              `https://dummyjson.com/products/category/${category}`
            );
            const data = await res.json();
            return { [category]: data.products };
          })
        );
        const productData = Object.assign({}, ...results);
        setProducts(productData);
      } catch (error) {
        console.error("Error Fetching", error);
      } finally {
        setLoaging(false);
      }
    };
    fetchProducts();
  }, []);
  console.log(products["smartphones"]);
  return (
    <PageTransition>
      <div>
        <HeroSlider />
        {loading
          ? categories.map((category) => <SlideProductLoading key={category} />)
          : categories.map((category) => (
              <SlideProduct
                key={category}
                data={products[category]}
                title={category.replace("-", " ")}
              />
            ))}
      </div>
    </PageTransition>
  );
}

export default Home;
