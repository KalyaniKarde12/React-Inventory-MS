import { useState, useEffect } from "react";
import axios from "axios";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:3030/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (!name.trim()) {
    setError("Category name is required");
    return;
  }

  try {
    // find the max id in existing categories
    const maxId = categories.length > 0 ? Math.max(...categories.map(c => Number(c.id) || 0)) : 0;

    await axios.post("http://localhost:3030/categories", {
      id: maxId + 1,
      name
    });

    setName("");
    setError("");
    fetchCategories();
  } catch (err) {
    console.error("Error adding category:", err);
    setError("Failed to add category");
  }
};


  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    try {
      await axios.delete(`http://localhost:3030/categories/${id}`);
      fetchCategories();
    } catch (err) {
      console.error("Error deleting category:", err);
    }
  };

  const handleEdit = (cat) => {
    const newName = prompt("Edit category name:", cat.name);
    if (newName && newName.trim()) {
      axios.put(`http://localhost:3030/categories/${cat.id}`, { name: newName })
        .then(fetchCategories)
        .catch(err => console.error("Error updating category:", err));
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

 return (
<div className="container-fluid px-4">
  <div className="row justify-content-center">
    
    {/* Add Category Card */}
    <div className="col-12 mb-4 d-flex justify-content-center">
      <div className="card shadow-sm border-0 w-100" style={{ maxWidth: "500px" }}>
        <div className="card-header bg-dark text-white fw-bold">
          Add Category
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              className="form-control mb-2"
              value={name}
              placeholder="Enter category name"
              onChange={(e) => setName(e.target.value)}
            />
            {error && <p className="text-danger mb-2">{error}</p>}
            <button type="submit" className="btn bg-dark text-white w-100">
              Add Category
            </button>
          </form>
        </div>
      </div>
    </div>

  
    <div className="col-12 mb-4 d-flex justify-content-center">
      <div className="card shadow-sm border-0 w-100" style={{ maxWidth: "700px" }}>
       
        <div className="card-body p-0">
          {categories.length > 0 ? (
            <table className="table table-striped mb-0">
              <thead className="table-dark">
                <tr>
                  <th scope="col">Sr. No</th>
                  <th scope="col">Category Name</th>
                  <th scope="col" className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat, index) => (
                  <tr key={cat.id}>
                    <td>{index + 1}</td>
                    <td>{cat.name}</td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => handleEdit(cat)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(cat.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="p-3 text-muted mb-0">No categories found.</p>
          )}
        </div>
      </div>
    </div>

  </div>
</div>

);

}
