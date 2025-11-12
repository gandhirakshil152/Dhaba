import React, { useEffect, useState } from "react";
import "./AddItem.css";

const API_URL = "https://68c13b3498c818a6940115c5.mockapi.io/Dishes";
const STORAGE_KEY = "dhaba_itemList";

export default function AddItem() {
  const [serverItems, setServerItems] = useState([]);
  const [itemList, setItemList] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", category: "", description: "" });
  const [editIndex, setEditIndex] = useState(-1);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then(setServerItems)
      .catch((err) => {
        console.error(err);
        alert("Failed to load items from server");
      });

    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    setItemList(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(itemList));
  }, [itemList]);

  const resetForm = () => {
    setForm({ name: "", price: "", category: "", description: "" });
    setEditIndex(-1);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, price, category, description } = form;

    if (!name || !price || !category || !description) {
      alert("Please fill all fields.");
      return;
    }

    if (Number(price) <= 0) {
      alert("Price must be greater than 0.");
      return;
    }

    const newItem = {
      ...form,
      price: Number(price),
      tempId: Date.now(),
    };

    if (editIndex >= 0) {
      const updated = [...itemList];
      updated[editIndex] = { ...updated[editIndex], ...newItem };
      setItemList(updated);
    } else {
      setItemList((prev) => [...prev, newItem]);
    }

    resetForm();
  };

  const editItem = (i) => {
    const it = itemList[i];
    setForm({ ...it });
    setEditIndex(i);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const removeItem = (i) => {
    if (window.confirm("Are you sure to delete this item?")) {
      setItemList((prev) => prev.filter((_, idx) => idx !== i));
    }
  };

  const submitToServer = async () => {
    if (itemList.length === 0) return alert("No local items to submit.");
    if (!window.confirm("Submit all local items to server?")) return;

    setSubmitting(true);
    try {
      for (const it of itemList) {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: it.name,
            price: it.price,
            category: it.category,
            description: it.description,
          }),
        });

        if (!res.ok) {
          const err = await res.text();
          throw new Error(err || "Submit failed");
        }
      }

      alert("Items submitted successfully.");
      const updated = await (await fetch(API_URL)).json();
      setServerItems(updated);
      setItemList([]);
      resetForm();
    } catch (err) {
      console.error(err);
      alert("Error while submitting: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="additem-page">
      <div className="container">
        <h2>Admin Menu Management</h2>

        <div className="flex">
          <form onSubmit={handleSubmit} className="panel form-panel" style={{ marginLeft: "180px" }}>
            <label htmlFor="name">
              Item Name
              <input id="name" placeholder="Item Name" value={form.name} onChange={handleChange} />
            </label>

            <label htmlFor="price">
              Price (₹)
              <input
                id="price"
                type="number"
                placeholder="Price"
                value={form.price}
                onChange={handleChange}
                min="0"
                step="0.01"
              />
            </label>

            <label htmlFor="category">
              Category
              <select id="category" value={form.category} onChange={handleChange}>
                <option value="">Select Category</option>
                <option value="Snacks">Snacks</option>
                <option value="Main Course">Main Course</option>
                <option value="Beverages">Beverages</option>
                <option value="Desserts">Desserts</option>
              </select>
            </label>

            <label htmlFor="description">
              Description
              <textarea
                id="description"
                rows="3"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
              />
            </label>

            <div className="form-buttons">
              <button
                type="submit"
                className="btn-submit"
                disabled={submitting}
              >
                {editIndex >= 0 ? "Update Item" : "Save Item"}
              </button>
              <button type="button" className="btn-clear" onClick={resetForm}>
                Clear
              </button>
              <button
                type="button"
                className="btn-submit"
                onClick={submitToServer}
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit to Server"}
              </button>
            </div>
          </form>

          <div className="panel table-panel" style={{ marginLeft: "180px" }}>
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
                {serverItems.map((it) => (
                  <tr key={it.id}>
                    <td>{it.name}</td>
                    <td>₹{Number(it.price).toLocaleString("en-IN")}</td>
                    <td>{it.category}</td>
                    <td>{it.description}</td>
                    <td>-</td>
                  </tr>
                ))}

                {serverItems.length === 0 && itemList.length === 0 && (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center" }}>
                      No items found
                    </td>
                  </tr>
                )}

                {itemList.map((it, i) => (
                  <tr key={it.tempId || i}>
                    <td>{it.name}</td>
                    <td>₹{Number(it.price).toLocaleString("en-IN")}</td>
                    <td>{it.category}</td>
                    <td>{it.description}</td>
                    <td>
                      <button className="btn-edit" onClick={() => editItem(i)}>
                        Edit
                      </button>
                      <button className="btn-delete" onClick={() => removeItem(i)}>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
