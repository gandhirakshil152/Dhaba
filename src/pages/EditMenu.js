import React, { useEffect, useState } from "react";
import "./EditMenu.css"; // 👈 Make sure to include this CSS file

const API_URL = "https://68c13b3498c818a6940115c5.mockapi.io/Dishes";

export default function EditMenu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetchMenu();
  }, []);

  async function fetchMenu() {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch menu.");
    } finally {
      setLoading(false);
    }
  }

  function openEdit(item) {
    setEditing({ ...item });
  }

  function closeModal() {
    setEditing(null);
  }

  async function submitEdit() {
    if (!editing) return;
    if (!editing.name || Number(editing.price) <= 0) {
      alert("Please enter a valid name and price.");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });

      if (!res.ok) throw new Error("Update failed");
      alert("Dish updated successfully!");
      closeModal();
      fetchMenu();
    } catch (err) {
      console.error(err);
      alert("Failed to update item.");
    }
  }

  async function deleteItem(id) {
    if (!window.confirm("Are you sure you want to delete this dish?")) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Delete failed");
      alert("Item deleted successfully.");
      fetchMenu();
    } catch (err) {
      console.error(err);
      alert("Failed to delete item.");
    }
  }

  return (
    <div className="edit-menu-page">
      <div className="container">
        <h2 className="heading">Edit Menu</h2>

        {loading ? (
          <div className="loader">Loading menu...</div>
        ) : (
          <table className="menu-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>₹ Price</th>
                <th>Category</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan="5" className="no-items">No items found.</td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>₹{Number(item.price).toLocaleString("en-IN")}</td>
                    <td>{item.category}</td>
                    <td>{item.description}</td>
                    <td>
                      <button className="btn-edit" onClick={() => openEdit(item)}>Edit</button>
                      <button className="btn-delete" onClick={() => deleteItem(item.id)}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}

        {editing && (
          <div className="modal" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h3>Edit Dish</h3>
              <label>
                Name:
                <input
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                />
              </label>

              <label>
                Price:
                <input
                  type="number"
                  value={editing.price}
                  onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })}
                />
              </label>

              <label>
                Category:
                <select
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                >
                  <option value="Snacks">Snacks</option>
                  <option value="Main Course">Main Course</option>
                  <option value="Beverages">Beverages</option>
                  <option value="Desserts">Desserts</option>
                </select>
              </label>

              <label>
                Description:
                <textarea
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                />
              </label>

              <div className="modal-actions">
                <button className="btn-edit" onClick={submitEdit}>Save</button>
                <button className="btn-delete" onClick={closeModal}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
