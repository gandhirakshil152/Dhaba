import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";  // ✅ import navigate
import "./AddItem.css";

const API_URL = "https://68c13b3498c818a6940115c5.mockapi.io/Dishes";

export default function ClientPage() {
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [showBill, setShowBill] = useState(false);

  const navigate = useNavigate(); // ✅ hook for navigation

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then(setMenuItems)
      .catch((err) => {
        console.error(err);
        alert("Failed to load menu from server");
      });
  }, []);

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((x) => x.id === item.id);
      if (existing) {
        return prev.map((x) =>
          x.id === item.id ? { ...x, qty: x.qty + 1 } : x
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((x) => x.id !== id));
    } else {
      setCart((prev) => prev.map((x) => (x.id === id ? { ...x, qty } : x)));
    }
  };

  const totalAmount = cart.reduce((sum, it) => sum + it.price * it.qty, 0);

  return (
    <div className="additem-page">
      <div className="container">
        
        {/* ✅ Back Button at top */}
        <button
          className="btn-back"
          onClick={() => navigate(-1)} // go to previous page
          style={{ marginBottom: "15px" }}
        >
          ⬅ Back
        </button>

        <h2>Client Menu & Billing</h2>

        <div className="flex" style={{ marginLeft: "180px" }}>
          {/* Menu Panel */}
          <div className="panel table-panel">
            <h3>Available Dishes</h3>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>₹ Price</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {menuItems.length === 0 && (
                  <tr>
                    <td colSpan="5">Loading menu...</td>
                  </tr>
                )}
                {menuItems.map((it) => (
                  <tr key={it.id}>
                    <td>{it.name}</td>
                    <td>₹{Number(it.price).toLocaleString("en-IN")}</td>
                    <td>{it.category}</td>
                    <td>{it.description}</td>
                    <td>
                      <button
                        className="btn-edit"
                        onClick={() => addToCart(it)}
                      >
                        Add to Cart
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cart Panel */}
          <div className="panel table-panel">
            <h3>Your Cart</h3>
            <table>
              <thead>
                <tr>
                  <th>Dish</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cart.length === 0 && (
                  <tr>
                    <td colSpan="5">No items in cart</td>
                  </tr>
                )}
                {cart.map((it) => (
                  <tr key={it.id}>
                    <td>{it.name}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        value={it.qty}
                        style={{ width: "60px" }}
                        onChange={(e) =>
                          updateQty(it.id, Number(e.target.value))
                        }
                      />
                    </td>
                    <td>₹{Number(it.price).toLocaleString("en-IN")}</td>
                    <td>
                      ₹{Number(it.price * it.qty).toLocaleString("en-IN")}
                    </td>
                    <td>
                      <button
                        className="btn-delete"
                        onClick={() => updateQty(it.id, 0)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {cart.length > 0 && (
              <div style={{ marginTop: "20px", textAlign: "right" }}>
                <h3>Total: ₹{totalAmount.toLocaleString("en-IN")}</h3>
                <button
                  className="btn-submit"
                  onClick={() => setShowBill(true)}
                >
                  Generate Bill
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Bill Section */}
        {showBill && cart.length > 0 && (
          <div
            className="panel table-panel"
            style={{ marginTop: "30px", marginLeft: "180px" }}
          >
            <h3>Final Bill</h3>
            <table>
              <thead>
                <tr>
                  <th>Dish</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((it) => (
                  <tr key={it.id}>
                    <td>{it.name}</td>
                    <td>{it.qty}</td>
                    <td>₹{it.price}</td>
                    <td>₹{it.price * it.qty}</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan="3" style={{ fontWeight: "bold" }}>
                    Grand Total
                  </td>
                  <td style={{ fontWeight: "bold" }}>
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </td>
                </tr>
              </tbody>
            </table>
            <div style={{ textAlign: "right", marginTop: "15px" }}>
              <button
                className="btn-clear"
                onClick={() => {
                  setCart([]);
                  setShowBill(false);
                }}
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
