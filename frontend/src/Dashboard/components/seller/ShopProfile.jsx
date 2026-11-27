
import { useState } from "react";
import "../../styles/ShopProfile.css";

function ShopProfile() {
  const [shop, setShop] = useState({
    shopName: "Electro World",
    ownerName: "Rahul Sharma",
    phone: "9876543210",
    email: "shop@example.com",
    market: "Central Market",
    block: "Block A",
    floor: "Ground Floor",
    shopNumber: "G-102",
    address: "Main Market Road",
    openingTime: "10:00",
    closingTime: "21:00"
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setShop({
      ...shop,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log("Shop Profile:", shop);
    alert("Shop profile updated successfully!");
  }

  return (
    <div className="shop-profile">

      <div className="shop-profile-heading">
        <h1>Shop Profile</h1>
        <p>Manage your shop information and location.</p>
      </div>

      <form onSubmit={handleSubmit}>

        <h2>Basic Information</h2>

        <div className="shop-form-grid">

          <div className="shop-form-group">
            <label>Shop Name</label>
            <input
              name="shopName"
              value={shop.shopName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="shop-form-group">
            <label>Owner Name</label>
            <input
              name="ownerName"
              value={shop.ownerName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="shop-form-group">
            <label>Phone Number</label>
            <input
              name="phone"
              value={shop.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="shop-form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={shop.email}
              onChange={handleChange}
            />
          </div>

        </div>

        <h2>Physical Shop Location</h2>

        <div className="shop-form-grid">

          <div className="shop-form-group">
            <label>Market Name</label>
            <input
              name="market"
              value={shop.market}
              onChange={handleChange}
              required
            />
          </div>

          <div className="shop-form-group">
            <label>Block</label>
            <input
              name="block"
              value={shop.block}
              onChange={handleChange}
            />
          </div>

          <div className="shop-form-group">
            <label>Floor</label>
            <input
              name="floor"
              value={shop.floor}
              onChange={handleChange}
            />
          </div>

          <div className="shop-form-group">
            <label>Shop Number</label>
            <input
              name="shopNumber"
              value={shop.shopNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="shop-form-group full-width">
            <label>Complete Address</label>
            <textarea
              name="address"
              value={shop.address}
              onChange={handleChange}
            />
          </div>

        </div>

        <h2>Business Hours</h2>

        <div className="shop-form-grid">

          <div className="shop-form-group">
            <label>Opening Time</label>
            <input
              type="time"
              name="openingTime"
              value={shop.openingTime}
              onChange={handleChange}
            />
          </div>

          <div className="shop-form-group">
            <label>Closing Time</label>
            <input
              type="time"
              name="closingTime"
              value={shop.closingTime}
              onChange={handleChange}
            />
          </div>

        </div>

        <button type="submit" className="shop-save-btn">
          Save Shop Profile
        </button>

      </form>

    </div>
  );
}

export default ShopProfile;
