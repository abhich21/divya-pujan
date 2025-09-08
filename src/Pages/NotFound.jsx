import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="container text-center py-5">
    <h1 className="display-3 text-orange">404</h1>
    <p>Page not found</p>
    <Link to="/" className="btn btn-primary">Go Home</Link>
  </div>
);

export default NotFound;
