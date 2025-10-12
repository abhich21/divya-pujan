// src/pages/Services/Services.jsx
import React from "react";
import { Card, Row, Col } from "antd";
import { ShoppingOutlined, UsergroupAddOutlined, CalendarOutlined, SolutionOutlined } from "@ant-design/icons";
import "./Services.css";

const Services = () => {
  const services = [
    { 
      title: "E-Commerce for Puja Products", 
      desc: "Find all your daily puja essentials like idols, diyas, incense sticks, and garlands. We also offer festival-specific kits for occasions like Navratri and Diwali.", 
      icon: <ShoppingOutlined className="service-icon" /> 
    },
    { 
      title: "Pandit Booking Services (Coming Soon)", 
      desc: "Coming soon! Book qualified and experienced pandits on-demand for various rituals. We offer virtual or in-person services with language and caste-based selection.", 
      icon: <UsergroupAddOutlined className="service-icon" /> 
    },
    { 
      title: "Event Services for Puja & Weddings (Coming Soon)", 
      desc: "Coming soon! Get full coordination support for your religious and traditional events, including mandap setup, floral décor, lighting, and sound systems.", 
      icon: <CalendarOutlined className="service-icon" /> 
    },
    { 
      title: "Food & Hospitality Services (Coming Soon)", 
      desc: "Coming soon! We will provide Prasad preparation, delivery, and catering for guests at your pujas and weddings.", 
      icon: <SolutionOutlined className="service-icon" /> 
    }
  ];

  return (
    <div className="services-container py-5">
      <div className="container">
        {/* Updated heading structure for better visual appeal */}
        <div className="text-center mb-5">
            <h2 className="services-heading">Our Divine Services</h2>
            <p className="services-subtitle">A dedicated platform for all your spiritual and ritual needs.</p>
        </div>
        <Row gutter={[24, 24]} justify="center">
          {services.map((s, i) => (
            <Col xs={24} md={12} lg={6} key={i}>
              <Card 
                className="service-card text-center"
                hoverable
                cover={<div className="card-icon-container">{s.icon}</div>}
              >
                {/* Added classes for title and description styling */}
                <h4 className="service-title-text">{s.title}</h4>
                <p className="service-desc-text">{s.desc}</p>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default Services;