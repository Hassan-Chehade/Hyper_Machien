import React, { useEffect, useState } from "react";
import { FiStar } from "react-icons/fi";
import { Button, ProductCard, SectionHeading } from "./ui";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch products from backend
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data.slice(-8).reverse()); // newest first
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p className="text-center py-10 text-muted">Loading products...</p>;

  return (
    <div id="Products" className="section container-page">
      <SectionHeading eyebrow="Browse Collection" title="Trending Products" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((item, index) => (
          <ProductCard key={index} product={item} badge="SALE 15%">
            <div className="flex gap-1 mb-3 text-primary">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} className="fill-current" />
              ))}
            </div>
            <Button className="w-full" onClick={() => navigate("/products")}>
              Shop Now
            </Button>
          </ProductCard>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <Button variant="outline" onClick={() => navigate("/products")}>
          View more
        </Button>
      </div>
    </div>
  );
};

export default Products;
