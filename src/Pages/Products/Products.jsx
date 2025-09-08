// src/pages/Products.jsx
import React, { useState } from "react";
import ProductCard from "../../components/Cards/ProductCard";
import { Pagination } from 'antd'; // Import Pagination component from antd
import "./Products.css";

// Dummy data for products. Increased the number of products for demonstration purposes.
const allProducts = [
  { id: 1, name: "Kalash", price: 300, image: "/kalash.jpg" },
  { id: 2, name: "Coconut", price: 60, image: "/coconut.jpg" },
  { id: 3, name: "Roli", price: 20, image: "/roli.jpg" },
  { id: 4, name: "Camphor", price: 30, image: "/camphor.jpg" },
  { id: 5, name: "Pooja Bell", price: 150, image: "/bell.jpg" },
  { id: 6, name: "Ghee Bottle", price: 120, image: "/ghee.jpg" },
  { id: 7, name: "Chandan Tika", price: 80, image: "/chandan.jpg" },
  { id: 8, name: "Mala", price: 250, image: "/mala.jpg" },
  { id: 9, name: "Diya Set", price: 200, image: "/diya.jpg" },
  { id: 10, name: "Ganesh Idol", price: 500, image: "/ganesh.jpg" },
  { id: 11, name: "Pooja Thali", price: 700, image: "/thali.jpg" },
  { id: 12, name: "Incense Sticks", price: 50, image: "/incense.jpg" },
  { id: 13, name: "Kumkum", price: 25, image: "/kumkum.jpg" },
  { id: 14, name: "Pooja Kalash Set", price: 450, image: "/kalash-set.jpg" },
  { id: 15, name: "Bhagwan Photo Frame", price: 350, image: "/photo-frame.jpg" },
];

const Products = () => {
  const pageSize = 8; // Number of products to show per page
  const [currentPage, setCurrentPage] = useState(1);
  
  // Calculate the products to display on the current page
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const productsToShow = allProducts.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top of the page on change
  };

  return (
    <div className="container py-5">
      <h2 className="text-center text-orange mb-4">All Products</h2>
      <div className="row justify-content-center">
        {productsToShow.map((p) => (
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 mb-4" key={p.id}>
            <ProductCard product={p} onAdd={() => {}} />
          </div>
        ))}
      </div>
      <div className="d-flex justify-content-center mt-4">
        <Pagination
          current={currentPage}
          pageSize={pageSize}
          total={allProducts.length}
          onChange={handlePageChange}
          showSizeChanger={false}
          className="custom-pagination"
        />
      </div>
    </div>
  );
};

export default Products;
