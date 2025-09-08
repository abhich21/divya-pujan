import React from "react";
import { Table, Button } from "antd";

const ManageBrahmans = () => {
  const brahmans = [{ key: 1, name: "Pandit Sharma", phone: "9999999999" }];

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Phone", dataIndex: "phone" },
    {
      title: "Action",
      render: () => <Button danger>Remove</Button>,
    },
  ];

  return (
    <div className="container py-5">
      <h2 className="text-orange mb-4">Manage Brahmans</h2>
      <Table dataSource={brahmans} columns={columns} pagination={false} />
    </div>
  );
};

export default ManageBrahmans;
