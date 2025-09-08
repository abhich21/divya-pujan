import React, { useState } from "react";
import { Button, Form, Input, Tabs, Radio, Card } from "antd";
import { toast } from "react-toastify";
import "./Checkout.css";

const { TabPane } = Tabs;

const Checkout = () => {
  const [step, setStep] = useState("address");
  const [form] = Form.useForm();
  const [paymentMethod, setPaymentMethod] = useState("razorpay");
  const [selectedAddress, setSelectedAddress] = useState(null);

  // Dummy saved addresses (later you can fetch from Redux or DB)
  const savedAddresses = [
    {
      id: 1,
      name: "Abhishek Sharma",
      phone: "9876543210",
      street: "Flat 101, Om Residency",
      city: "Indore",
      state: "Madhya Pradesh",
      pincode: "452001",
    },
    {
      id: 2,
      name: "Priya Verma",
      phone: "9123456789",
      street: "House No 21, Sector 14",
      city: "Bhopal",
      state: "Madhya Pradesh",
      pincode: "462001",
    },
  ];

  const handleAddressSubmit = (values) => {
    console.log("Address:", values);
    toast.success("Address saved successfully!");
    setSelectedAddress(values);
    setStep("payment");
  };

  const handleSelectSaved = (addr) => {
    setSelectedAddress(addr);
    toast.info("Selected saved address.");
    setStep("payment");
  };

  const handlePayment = () => {
    if (!selectedAddress) {
      toast.error("Please select or add an address first!");
      return;
    }
    toast.info(`Proceeding with ${paymentMethod} (demo).`);
  };

  return (
    <div className="container py-5 checkout-container">
      <h2 className="text-orange mb-4">Checkout</h2>

      <Tabs activeKey={step} onChange={setStep}>
        {/* ADDRESS TAB */}
        <TabPane tab="1. Address" key="address">
          <h5 className="mb-3">Add New Address</h5>
          <Form
            form={form}
            layout="vertical"
            onFinish={handleAddressSubmit}
            className="checkout-form mb-4"
          >
            <Form.Item label="Full Name" name="name" rules={[{ required: true }]}>
              <Input placeholder="Your full name" />
            </Form.Item>
            <Form.Item label="Phone Number" name="phone" rules={[{ required: true }]}>
              <Input placeholder="10-digit mobile" />
            </Form.Item>
            <Form.Item label="Street Address" name="street" rules={[{ required: true }]}>
              <Input placeholder="Flat/Street/Area" />
            </Form.Item>
            <Form.Item label="City" name="city" rules={[{ required: true }]}>
              <Input placeholder="City" />
            </Form.Item>
            <Form.Item label="State" name="state" rules={[{ required: true }]}>
              <Input placeholder="State" />
            </Form.Item>
            <Form.Item label="Pincode" name="pincode" rules={[{ required: true }]}>
              <Input placeholder="6-digit pincode" />
            </Form.Item>

            <Button type="primary" htmlType="submit" block>
              Save Address & Continue
            </Button>
          </Form>

          <h5 className="mb-3">Saved Addresses</h5>
          <div className="saved-addresses">
            {savedAddresses.map((addr) => (
              <Card
                key={addr.id}
                className={`saved-address-card ${
                  selectedAddress?.id === addr.id ? "active" : ""
                }`}
                onClick={() => handleSelectSaved(addr)}
              >
                <p className="fw-bold mb-1">{addr.name} ({addr.phone})</p>
                <p className="mb-0">
                  {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                </p>
              </Card>
            ))}
          </div>
        </TabPane>

        {/* PAYMENT TAB */}
        <TabPane tab="2. Payment" key="payment" disabled={step !== "payment"}>
          <div className="payment-section">
            <h5 className="mb-3">Select Payment Method</h5>
            <Radio.Group
              onChange={(e) => setPaymentMethod(e.target.value)}
              value={paymentMethod}
              className="payment-options"
            >
              <Radio value="razorpay">Razorpay</Radio>
              <Radio value="cod">Cash on Delivery</Radio>
              <Radio value="card">Credit/Debit Card</Radio>
              <Radio value="netbanking">Net Banking</Radio>
              <Radio value="upi">UPI</Radio>
            </Radio.Group>

            <Button type="primary" block className="mt-4" onClick={handlePayment}>
              Pay Now
            </Button>
          </div>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default Checkout;
