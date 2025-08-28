import Hero from "../components/Hero";
import Collections from "../components/collections";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

function Home({ handleFlyToCart }) {
  return (
    <>
      <Hero />
      <div className="p-4">
        <Collections />
      </div>
      <div className="p-10">
        <h1 className="text-2xl font-bold text-center mb-6">All Products</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              handleFlyToCart={handleFlyToCart}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;
