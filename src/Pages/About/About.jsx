// src/pages/About/About.jsx
import React from "react";
import { Card, Row, Col } from "antd";
import { CheckCircleOutlined, TeamOutlined, HeartOutlined } from "@ant-design/icons";
import "./About.css";

const About = () => (
  <div className="about-container py-5">
    <div className="container">
      
      {/* Updated Attractive Heading Structure */}
      <div className="text-center mb-5"> 
        <h2 className="about-heading">About Us</h2>
        <p className="about-subtitle">
          Divya Pujan is a holistic e-commerce platform designed to serve the spiritual and cultural needs of Indian families. We are your one-stop destination for all things tradition-bound, from daily puja essentials to full-scale event management.
        </p>
      </div>

      <section className="vision-section text-center mb-5">
        <h3 className="section-title">Our Vision</h3>
        <p className="vision-text">
          To preserve and promote Indian spiritual traditions by offering trusted, convenient, and culturally rooted services through a seamless digital platform.
        </p>
      </section>

      <section className="usp-section mb-5">
        <h3 className="section-title text-center mb-4">Our Unique Propositions</h3>
        {/* Added 'usp-row' class to help with equal height styling */}
        <Row gutter={[24, 24]} justify="center" className="usp-row"> 
          <Col xs={24} md={8}>
            <Card className="usp-card text-center" hoverable>
              <CheckCircleOutlined className="usp-icon" />
              <h4 className="usp-title">Verified, Experienced Pandits</h4>
              <p className="usp-desc">Book qualified pandits for your rituals, with assurance of expertise and authenticity.</p>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="usp-card text-center" hoverable>
              <TeamOutlined className="usp-icon" />
              <h4 className="usp-title">End-to-End Event Management</h4>
              <p className="usp-desc">We provide full coordination support for all your religious and traditional events, from start to finish.</p>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="usp-card text-center" hoverable>
              <HeartOutlined className="usp-icon" />
              <h4 className="usp-title">Authentic Puja Samagri</h4>
              <p className="usp-desc">Get all the authentic puja items and festival-specific kits delivered directly to your doorstep.</p>
            </Card>
          </Col>
        </Row>
      </section>

      <section className="target-audience-section text-center p-4">
        <h3 className="section-title">Our Target Audience</h3>
        <p className="audience-text">
          We proudly serve urban Indian families, event planners, community groups, and religious organizations.
        </p>
      </section>
    </div>
  </div>
);

export default About;