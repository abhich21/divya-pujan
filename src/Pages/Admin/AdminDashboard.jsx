import React from "react";
import { Card } from "antd";
import { PieChart, Pie, Tooltip } from "recharts";

const data = [
  { name: "Products", value: 20 },
  { name: "Brahmans", value: 10 },
  { name: "Orders", value: 50 },
];

const AdminDashboard = () => (
  <div className="container py-5">
    <h2 className="text-orange mb-4">Admin Dashboard</h2>
    <div className="row">
      <div className="col-md-6">
        <Card title="Statistics">
          <PieChart width={300} height={250}>
            <Pie data={data} dataKey="value" cx="50%" cy="50%" outerRadius={80} fill="#ff6600" />
            <Tooltip />
          </PieChart>
        </Card>
      </div>
      <div className="col-md-6">
        <Card title="Summary">
          <p>Products: 20</p>
          <p>Brahmans: 10</p>
          <p>Orders: 50</p>
        </Card>
      </div>
    </div>
  </div>
);

export default AdminDashboard;
