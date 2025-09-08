// src/components/SearchBar/SearchBar.jsx
import React, { useState } from "react";
import { Input, List, Avatar } from "antd";
import "./SearchBar.css";

const dummyProducts = [
  { id: 1, name: "Ganesh Idol", image: "https://i.pinimg.com/236x/69/b9/6a/69b96a8f2a959dba5d26b77613e17dd2.jpg" },
  { id: 2, name: "Diya Set", image: "/diya.jpg" },
  { id: 3, name: "Pooja Thali", image: "/thali.jpg" },
  { id: 4, name: "Incense Sticks", image: "/incense.jpg" },
];

const SearchBar = ({ visible }) => {
  const [query, setQuery] = useState("");

  const filtered = query
    ? dummyProducts.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div className={`search-bar-container ${visible ? "open" : ""}`}>
      <div className="container py-3">
        <Input
          placeholder="Search products..."
          size="large"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {filtered.length > 0 && (
          <List
            itemLayout="horizontal"
            dataSource={filtered}
            className="mt-3 suggestion-list"
            renderItem={item => (
              <List.Item className="suggestion-item">
                <List.Item.Meta
                  avatar={<Avatar src={item.image} shape="square" size={48} />}
                  title={<span>{item.name}</span>}
                />
              </List.Item>
            )}
          />
        )}
      </div>
    </div>
  );
};

export default SearchBar;
