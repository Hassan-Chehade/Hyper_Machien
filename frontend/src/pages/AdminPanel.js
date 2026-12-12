import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../components/AuthContext";
import { useNavigate } from "react-router-dom";
import AdminOrders from "../components/AdminOrders";
import { useToast } from "../components/Toast";
import { formatPrice } from "../price";
import { Button, Card, Field } from "../components/ui";

const AdminPanel = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  // ---------------- Products ----------------
  const [products, setProducts] = useState([]);
  const [productForm, setProductForm] = useState({
    name: "",
    category: "",
    price: "",
    img: null,
  });
  const [editProductId, setEditProductId] = useState(null);

  // ---------------- Hero Images ----------------
  const [heroImages, setHeroImages] = useState([]);
  const [heroFile, setHeroFile] = useState(null);
  // Changing the key empties a file input
  const [productFileKey, setProductFileKey] = useState(0);
  const [heroFileKey, setHeroFileKey] = useState(0);

  const categories = [
    "Earbuds",
    "USB",
    "Speakers",
    "Laptops",
    "Headsets",
    "Mouse",
    "Camera",
    "Watches",
  ];

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    if (!isAdmin) navigate("/login");
    else {
      fetchProducts();
      fetchHeroImages();
    }
  }, [isAdmin, navigate]);

  const showError = (err) => {
    console.error(err);
    if (err.response?.status === 401) return logout(); // session expired
    toast(err.response?.data?.message || err.response?.data?.error || "Request failed");
  };

  // --------- Fetch Data ----------
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchHeroImages = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/hero");
      setHeroImages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // --------- Handlers for Products ----------
  const handleProductChange = (e) => {
    if (e.target.name === "img") setProductForm({ ...productForm, img: e.target.files[0] });
    else setProductForm({ ...productForm, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdateProduct = async () => {
    const formData = new FormData();
    formData.append("name", productForm.name);
    formData.append("category", productForm.category);
    formData.append("price", productForm.price);
    if (productForm.img) formData.append("img", productForm.img);

    try {
      if (editProductId) {
        await axios.put(
          `http://localhost:5000/api/admin/update-product/${editProductId}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
      } else {
        await axios.post(
          "http://localhost:5000/api/admin/add-product",
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
      }
      setProductForm({ name: "", category: "", price: "", img: null });
      setEditProductId(null);
      setProductFileKey((k) => k + 1);
      fetchProducts();
    } catch (err) {
      showError(err);
    }
  };

  const handleEditProduct = (product) => {
    setEditProductId(product.id);
    setProductForm({ ...product, img: null });
  };

  const handleDeleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/admin/delete-product/${id}`);
      fetchProducts();
    } catch (err) {
      showError(err);
    }
  };

  // --------- Handlers for Hero ----------
  const handleHeroFileChange = (e) => {
    setHeroFile(e.target.files[0]);
  };

  const handleAddHero = async () => {
    if (!heroFile) return toast("Please select an image");
    const formData = new FormData();
    formData.append("img", heroFile);

    try {
      await axios.post("http://localhost:5000/api/admin/add-hero", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setHeroFile(null);
      setHeroFileKey((k) => k + 1);
      fetchHeroImages();
    } catch (err) {
      showError(err);
    }
  };

  const handleDeleteHero = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/admin/delete-hero/${id}`);
      fetchHeroImages();
    } catch (err) {
      showError(err);
    }
  };

  return (
    <div className="page">
      <h1 className="title-page mb-6">Admin Panel</h1>

      {isAdmin && <AdminOrders onError={showError} />}

      {/* ---------------- Products Form ---------------- */}
      <Card className="mb-10 p-6">
        <h2 className="title-sub mb-4">{editProductId ? "Edit Product" : "Add Product"}</h2>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <Field label="Name" name="name" placeholder="Name" value={productForm.name} onChange={handleProductChange} />
          <Field label="Category" as="select" name="category" value={productForm.category} onChange={handleProductChange}>
            <option value="">Select Category</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>{cat}</option>
            ))}
          </Field>
          <Field label="Price" name="price" placeholder="Price" value={productForm.price} onChange={handleProductChange} />
          <Field label="Picture" key={productFileKey} name="img" type="file" accept="image/*" onChange={handleProductChange} />
        </div>
        <Button onClick={handleAddOrUpdateProduct}>{editProductId ? "Update" : "Add"}</Button>
      </Card>

      {/* ---------------- Products Table ---------------- */}
      <div className="mb-10">
        <h2 className="title-sub mb-4">All Products</h2>
        <div className="table-wrap">
          <table className="data-table data-table-stack">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Img</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="font-medium">{p.name}</td>
                  <td data-label="Category">{p.category}</td>
                  <td data-label="Price">{formatPrice(p.price)}</td>
                  <td>
                    {p.img && <img src={`http://localhost:5000${p.img}`} alt={p.name} className="w-12 h-12 object-contain" />}
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEditProduct(p)}>Edit</Button>
                      <Button variant="danger" size="sm" onClick={() => handleDeleteProduct(p.id)}>Delete</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ---------------- Hero Images Table ---------------- */}
      <Card className="p-6">
        <h2 className="title-sub mb-4">Hero Images</h2>
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            key={heroFileKey}
            type="file"
            accept="image/*"
            aria-label="Hero image"
            onChange={handleHeroFileChange}
            className="input"
          />
          <Button onClick={handleAddHero}>Add Hero</Button>
        </div>

        <div className="table-wrap">
          <table className="data-table data-table-stack">
            <thead>
              <tr>
                <th>Image</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {heroImages.map((hero, index) => (
                <tr key={index}>
                  <td>
                    {hero.img && <img src={`http://localhost:5000${hero.img}`} alt="Hero" className="w-32 h-16 object-cover rounded-control" />}
                  </td>
                  <td>
                    <Button variant="danger" size="sm" onClick={() => handleDeleteHero(hero.id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default AdminPanel;
