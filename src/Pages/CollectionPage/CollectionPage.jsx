import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Card, Button, Pagination } from "antd";
import { addToCart } from "../../redux/slices/cartSlice";
import "./CollectionPage.css";

// Dummy products grouped by category
const categoryProducts = {
  "kerala-diya": [
    { id: 101, name: "Kerala Brass Diya", price: 300, image: "/kerala-diya-1.jpg", description: "Elegant brass diya for puja." },
    { id: 102, name: "Kerala Hanging Diya", price: 450, image: "/kerala-diya-2.jpg", description: "Traditional hanging diya." },
    { id: 103, name: "Kerala Oil Diya", price: 250, image: "/kerala-diya-3.jpg", description: "Classic oil diya." },
    { id: 104, name: "Kerala Designer Diya", price: 600, image: "/kerala-diya-4.jpg", description: "Designer diya for temple decor." },
    // add more for pagination
  ],
  "pooja-thali": [
    { id: 201, name: "Silver Pooja Thali", price: 800, image: "/thali-1.jpg", description: "Silver thali with design." },
    { id: 202, name: "Brass Pooja Thali", price: 500, image: "/thali-2.jpg", description: "Brass thali with kumkum holders." },
    { id: 203, name: "Decorated Pooja Thali", price: 700, image: "/thali-3.jpg", description: "Decorated with beads." },
  ],
  "chimney-diya": [
    { id: 301, name: "Glass Chimney Diya", price: 200, image: "/chimney-1.jpg", description: "Glass cover diya." },
    { id: 302, name: "Designer Chimney Diya", price: 350, image: "/chimney-2.jpg", description: "Designer chimney diya." },
  ],
};

const CollectionPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const products = categoryProducts[category] || [];
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4; // products per page

  const startIndex = (currentPage - 1) * pageSize;
  const paginatedProducts = products.slice(startIndex, startIndex + pageSize);

  return (
    <div className="container py-5 collection-page">
      <h2 className="mb-4 text-center text-orange text-capitalize">
        {category.replace("-", " ")} Collection
      </h2>

      <div className="row">
        {paginatedProducts.map((p) => (
          <div key={p.id} className="col-md-3 mb-4">
            <Card
              hoverable
              cover={<img alt={p.name} src={p.image} className="collection-product-img" />}
              onClick={() => navigate(`/product/${p.id}`)}
            >
              <Card.Meta title={p.name} description={`₹${p.price}`} />
              <Button
                type="primary"
                block
                className="mt-2"
                onClick={(e) => {
                  e.stopPropagation(); // avoid navigation
                  dispatch(addToCart({ ...p, quantity: 1 }));
                }}
              >
                Add to Cart
              </Button>
            </Card>
          </div>
        ))}
      </div>

      {products.length > pageSize && (
        <div className="d-flex justify-content-center my-4">
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={products.length}
            onChange={(page) => setCurrentPage(page)}
          />
        </div>
      )}

    </div>
  );
};

export default CollectionPage;
