// src/pages/Pooja/PoojaDetails.jsx
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Card, Button, List, Spin } from "antd";
import { ShoppingCartOutlined } from '@ant-design/icons';
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice"; // ✅ use your existing addToCart
import "./PoojaDetails.css";

// Dummy data (same as before)
const dummyPoojaDetails = [
  { 
    id: "1", 
    name: "Rudra Abhishek", 
    image: "/rudra-abhishek.jpg", 
    samagri: [
      { name: "Bel Patra", quantity: "108 leaves" },
      { name: "Dhatura", quantity: "7 fruits" },
      { name: "Ganga Jal", quantity: "1 bottle" },
      { name: "Doodh", quantity: "1 liter" },
      { name: "Shahad", quantity: "1 jar" },
      { name: "Ghee", quantity: "1 jar" },
      { name: "Sugandh", quantity: "1 bottle" },
      { name: "Chandan Tika", quantity: "1 pack" },
      { name: "Diya", quantity: "5 pieces" },
      { name: "Mishri", quantity: "1 bowl" },
      { name: "Akshat", quantity: "100 grams" },
      { name: "Tulsi Leaves", quantity: "51 leaves" },
      { name: "Incense Sticks", quantity: "1 pack" },
      { name: "Pooja Thali", quantity: "1 piece" },
    ]
  },
  { 
    id: "2", 
    name: "Sunderkaand Paath", 
    image: "/sunderkaand.jpg", 
    samagri: [
      { name: "Ladoo", quantity: "100 grams" },
      { name: "Sindoor", quantity: "1 box" },
      { name: "Chandan", quantity: "1 pack" },
      { name: "Deepak", quantity: "1 piece" },
      { name: "Agarbatti", quantity: "1 pack" },
      { name: "Phool", quantity: "1 mala" },
      { name: "Tulsi", quantity: "10 leaves" },
    ]
  },
  { 
    id: "3", 
    name: "Vishnu Katha", 
    image: "/vishnu-katha.jpg", 
    samagri: [
      { name: "Kesar", quantity: "1 gram" },
      { name: "Paan", quantity: "5 leaves" },
      { name: "Supari", quantity: "5 pieces" },
      { name: "Elaichi", quantity: "10 pieces" },
      { name: "Lavang", quantity: "10 pieces" },
      { name: "Akshat", quantity: "100 grams" },
      { name: "Mishri", quantity: "1 bowl" },
    ]
  },
  { 
    id: "4", 
    name: "Satyanarayan Puja", 
    image: "/satyanarayan.jpg", 
    samagri: [
      { name: "Kalash", quantity: "1 piece" },
      { name: "Pooja Thali", quantity: "1 piece" },
      { name: "Kala til", quantity: "50 grams" },
      { name: "Dhan", quantity: "100 grams" },
      { name: "Panchamrut", quantity: "1 bowl" },
      { name: "Naivedyam", quantity: "as per recipe" },
      { name: "Pushp", quantity: "2 malas" },
    ]
  }
];

const PoojaDetails = () => {
  const { poojaId } = useParams();
  const [pooja, setPooja] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    setLoading(true);
    const foundPooja = dummyPoojaDetails.find(p => p.id === poojaId);
    setPooja(foundPooja || null);
    setLoading(false);
  }, [poojaId]);

  if (loading) {
    return <div className="loading-container"><Spin size="large" /></div>;
  }

  if (!pooja) {
    return <div className="not-found-container">Pooja not found.</div>;
  }

  // ✅ Add all samagri at once
  const handleAddAll = () => {
    pooja.samagri.forEach(item => {
      dispatch(addToCart({ id: `${pooja.id}-${item.name}`, name: item.name, quantity: 1 }));
    });
  };

  return (
    <div className="pooja-details-container container my-5">
      <Card
        className="pooja-details-card"
        cover={<img alt={pooja.name} src={pooja.image} className="pooja-details-image" />}
      >
        <div className="pooja-details-content">
          <h2 className="pooja-details-title">{pooja.name}</h2>
          <h4 className="samagri-list-title">Required Samagri:</h4>
          <List
            dataSource={pooja.samagri}
            renderItem={item => (
              <List.Item
                actions={[
                  <Button
                    type="primary"
                    size="small"
                    onClick={() =>
                      dispatch(addToCart({ id: `${pooja.id}-${item.name}`, name: item.name, quantity: 1 }))
                    }
                  >
                    <ShoppingCartOutlined /> Add
                  </Button>
                ]}
              >
                {item.name} - {item.quantity}
              </List.Item>
            )}
          />
          <Button
            type="primary"
            size="large"
            className="add-all-btn mt-4"
            onClick={handleAddAll}
          >
            <ShoppingCartOutlined /> Add All Pooja Samagris at Once
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default PoojaDetails;
