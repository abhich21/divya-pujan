import React from "react";
import { Table, Button } from "antd";

const ManageProducts = () => {
  const products = [{ key: 1, name: "Diya", price: 200 }];

  const columns = [
    { title: "Product", dataIndex: "name" },
    { title: "Price", dataIndex: "price" },
    {
      title: "Action",
      render: () => <Button danger>Delete</Button>,
    },
  ];

  return (
    <div className="container py-5">
      <h2 className="text-orange mb-4">Manage Products</h2>
      <Table dataSource={products} columns={columns} pagination={false} />
    </div>
  );
};

export default ManageProducts;
