import React, { useEffect, useLayoutEffect, useState } from "react";
import axios from "axios";
import { Button, ProductCard } from "../components/ui";
import { useToast } from "../components/Toast";
import { useNavigate, useNavigationType, useSearchParams } from "react-router-dom";
import { useAuth } from "../components/AuthContext";
import { useCart } from "../components/CartContext";
import BackButton from "../components/BackButton";

const ProductSection = ({ title, products }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const handleAdd = (item) => {
    if (!user) return navigate("/login");
    addToCart(item);
    toast(`${item.name} added to cart`);
  };

  return (
    <section className="mb-12">
      <h2 className="title-page mb-6">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((item, index) => (
          <ProductCard key={index} product={item}>
            <Button className="w-full" onClick={() => handleAdd(item)}>
              Add to Cart
            </Button>
          </ProductCard>
        ))}
      </div>
    </section>
  );
};

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [params] = useSearchParams();
  const selected = params.get("category");
  const navigationType = useNavigationType();

  // A category opens at the top. Going back to it keeps the old position.
  useLayoutEffect(() => {
    if (selected && navigationType !== "POP") window.scrollTo(0, 0);
  }, [selected, navigationType]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
      setLoaded(true);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  const categories = [...new Set(products.map((p) => p.category))].filter(
    (c) => !selected || c === selected
  );

  return (
    <div className="page">
      {selected && <BackButton className="mb-4" />}
      {loaded && categories.length === 0 && (
        <p className="text-center py-10 text-muted">No products in this category yet.</p>
      )}
      {categories.map((cat) => (
        <ProductSection
          key={cat}
          title={cat}
          products={products.filter((p) => p.category === cat)}
        />
      ))}
    </div>
  );
};

export default ProductsPage;
