// src/pages/Profile/Profile.jsx
import React, { useState } from "react";
import { Card, Button, Input, Form, List, Empty, Image } from "antd";
import { EditOutlined, SaveOutlined, DeleteOutlined, PlusCircleOutlined } from '@ant-design/icons';
import "./Profile.css";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [form] = Form.useForm();

  // Dummy data for demonstration
  const [profileData, setProfileData] = useState({
    name: "Demo User",
    email: "demo@user.com",
    mobile: "9876543210",
  });

  const [orders, setOrders] = useState([
    { 
      id: 1, 
      orderId: "ORD-12345", 
      date: "2024-08-15", 
      total: 750, 
      status: "Delivered", 
      address: "123 Divine Street, Pooja Nagar",
      products: [
        { name: "Pooja Thali", image: "/thali.jpg" },
        { name: "Incense Sticks", image: "/incense.jpg" }
      ]
    },
    { 
      id: 2, 
      orderId: "ORD-67890", 
      date: "2024-08-10", 
      total: 1200, 
      status: "Shipped", 
      address: "456 Karma Marg, Moksha Pur",
      products: [
        { name: "Ganesh Idol", image: "/ganesh.jpg" },
        { name: "Diya Set", image: "/diya.jpg" },
        { name: "Pooja Bell", image: "/bell.jpg" }
      ]
    },
  ]);

  const [addresses, setAddresses] = useState([
    { id: 1, label: "Home", street: "123 Divine Street", city: "Pooja Nagar", state: "Delhi", zip: "110001" },
    { id: 2, label: "Work", street: "456 Karma Marg", city: "Moksha Pur", state: "Haryana", zip: "122001" },
  ]);

  const handleEditProfile = () => {
    setIsEditing(true);
    form.setFieldsValue(profileData);
  };

  const handleSaveProfile = (values) => {
    setProfileData(values);
    setIsEditing(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4>Personal Details</h4>
              {!isEditing && (
                <Button type="default" onClick={handleEditProfile} icon={<EditOutlined />}>
                  Edit
                </Button>
              )}
            </div>
            <Form
              form={form}
              layout="vertical"
              initialValues={profileData}
              onFinish={handleSaveProfile}
            >
              <Form.Item label="Name" name="name">
                <Input disabled={!isEditing} />
              </Form.Item>
              <Form.Item label="Email" name="email">
                <Input disabled={!isEditing} />
              </Form.Item>
              <Form.Item label="Mobile Number" name="mobile">
                <Input disabled={!isEditing} />
              </Form.Item>
              {isEditing && (
                <Form.Item>
                  <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                    Save
                  </Button>
                </Form.Item>
              )}
            </Form>
          </div>
        );
      case "orders":
        return (
          <div>
            <h4>My Orders</h4>
            {orders.length === 0 ? (
              <Empty description="No orders found." />
            ) : (
              <List
                itemLayout="horizontal"
                dataSource={orders}
                renderItem={(item) => (
                  <List.Item>
                    <div className="order-item-content">
                      <div className="order-summary">
                        <List.Item.Meta
                          title={`Order ID: ${item.orderId}`}
                          description={`Date: ${item.date} | Total: ₹${item.total} | Status: ${item.status}`}
                        />
                        <div className="order-products-container mt-3">
                          {item.products.map((product, index) => (
                            <div key={index} className="order-product-item">
                              <Image 
                                src={product.image} 
                                alt={product.name} 
                                className="order-product-image" 
                                preview={false}
                                fallback="https://placehold.co/50x50/cccccc/000000?text=No+Image"
                              />
                              <p className="order-product-title">{product.name}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="order-details-btn">
                        <Button type="link">View Details</Button>
                      </div>
                    </div>
                  </List.Item>
                )}
              />
            )}
          </div>
        );
      case "addresses":
        return (
          <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4>My Addresses</h4>
              <Button type="primary" icon={<PlusCircleOutlined />}>
                Add New
              </Button>
            </div>
            {addresses.length === 0 ? (
              <Empty description="No addresses saved." />
            ) : (
              <List
                itemLayout="horizontal"
                dataSource={addresses}
                renderItem={(item) => (
                  <List.Item
                    actions={[
                      <Button type="link" icon={<EditOutlined />} key="edit" />,
                      <Button type="link" danger icon={<DeleteOutlined />} key="delete" />
                    ]}
                  >
                    <List.Item.Meta
                      title={item.label}
                      description={`${item.street}, ${item.city}, ${item.state} - ${item.zip}`}
                    />
                  </List.Item>
                )}
              />
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container py-5">
      <h2 className="text-orange mb-4 text-center">My Profile</h2>
      <Card className="profile-card">
        <div className="tabs-container mb-4">
          <button
            className={`tab-btn ${activeTab === 'profile' ? 'active-tab' : 'inactive-tab'}`}
            onClick={() => setActiveTab('profile')}
          >
            Profile
          </button>
          <button
            className={`tab-btn ${activeTab === 'orders' ? 'active-tab' : 'inactive-tab'}`}
            onClick={() => setActiveTab('orders')}
          >
            My Orders
          </button>
          <button
            className={`tab-btn ${activeTab === 'addresses' ? 'active-tab' : 'inactive-tab'}`}
            onClick={() => setActiveTab('addresses')}
          >
            My Addresses
          </button>
        </div>
        <div className="tab-content-container">
          {renderContent()}
        </div>
      </Card>
    </div>
  );
};

export default Profile;
