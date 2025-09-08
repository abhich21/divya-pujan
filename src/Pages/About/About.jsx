// src/pages/About/About.jsx
import React from "react";
import { Card, Row, Col } from "antd";
import { CheckCircleOutlined, TeamOutlined, HeartOutlined } from "@ant-design/icons";
import "./About.css";

const About = () => (
  <div className="about-container py-5">
    <div className="container">
      <h2 className="text-center text-orange mb-4">About Us</h2>
      <p className="lead text-center mb-5">
        Divya Pujan is a holistic e-commerce platform designed to serve the spiritual and cultural needs of Indian families. We are your one-stop destination for all things tradition-bound, from daily puja essentials to full-scale event management.
      </p>

      <section className="vision-section text-center mb-5">
        <h3 className="section-title">Our Vision</h3>
        <p>
          To preserve and promote Indian spiritual traditions by offering trusted, convenient, and culturally rooted services through a seamless digital platform.
        </p>
      </section>

      <section className="usp-section mb-5">
        <h3 className="section-title text-center mb-4">Our Unique Propositions</h3>
        <Row gutter={[16, 16]} justify="center">
          <Col xs={24} md={8}>
            <Card className="usp-card text-center">
              <CheckCircleOutlined className="usp-icon" />
              <h4>Verified, Experienced Pandits</h4>
              <p>Book qualified pandits for your rituals, with assurance of expertise and authenticity.</p>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="usp-card text-center">
              <TeamOutlined className="usp-icon" />
              <h4>End-to-End Event Management</h4>
              <p>We provide full coordination support for all your religious and traditional events, from start to finish.</p>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="usp-card text-center">
              <HeartOutlined className="usp-icon" />
              <h4>Authentic Puja Samagri</h4>
              <p>Get all the authentic puja items and festival-specific kits delivered directly to your doorstep.</p>
            </Card>
          </Col>
        </Row>
      </section>

      <section className="target-audience-section text-center">
        <h3 className="section-title">Our Target Audience</h3>
        <p>
          We proudly serve urban Indian families, event planners, community groups, and religious organizations.
        </p>
      </section>
    </div>
  </div>
);

export default About;
