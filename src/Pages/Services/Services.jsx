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
    <div className="services-container">
      <div className="container">
        <h2 className="text-center text-orange mb-4">Our Services</h2>
        <Row gutter={[16, 16]} justify="center">
          {services.map((s, i) => (
            <Col xs={24} md={12} lg={6} key={i}>
              <Card 
                className="service-card text-center"
                hoverable
                cover={<div className="card-icon-container">{s.icon}</div>}
              >
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default Services;
