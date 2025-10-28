import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Paradise Nursery</h1>
      <p>Your one-stop shop for houseplants!</p>
      <Link to="/products">
        <button style={{ padding: "10px 20px", marginTop: "20px" }}>Browse Plants</button>
      </Link>
    </div>
  );
};

export default LandingPage;
