// src/pages/Cart/Cart.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Button } from "antd";
import { removeFromCart, increaseQuantity, decreaseQuantity } from "../../redux/slices/cartSlice";
import { Link } from "react-router-dom";

const Cart = () => {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="container py-5">
      <h2 className="text-orange mb-4">My Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {items.map((item) => (
              <li
                className="list-group-item d-flex justify-content-between align-items-center"
                key={item.id}
              >
                <span>{item.name}</span>
                <div className="d-flex align-items-center">
                  <span className="me-3">₹{item.price}</span>
                  <div className="d-flex align-items-center me-3">
                    <Button size="small" onClick={() => dispatch(decreaseQuantity(item.id))}>-</Button>
                    <span className="mx-2">{item.quantity}</span>
                    <Button size="small" onClick={() => dispatch(increaseQuantity(item.id))}>+</Button>
                  </div>
                  <Button danger onClick={() => dispatch(removeFromCart(item.id))}>
                    Remove
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/checkout">
            <Button type="primary">Proceed to Checkout</Button>
          </Link>
        </>
      )}
    </div>
  );
};

export default Cart;
