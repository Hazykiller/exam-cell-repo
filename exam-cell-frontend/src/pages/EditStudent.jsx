import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/studentForm.css";


const API_BASE = "http://localhost:3000/api/students";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({});

  useEffect(() => {
    fetch(`${API_BASE}/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setForm({
          ...data.data,
          date_of_birth: data.data.date_of_birth?.slice(0, 10),
        });
        setLoading(false);
      })
     .catch(() => {
        alert("Failed to load student");
        navigate("/students");
      });

  }, [id, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`${API_BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!data.success) {
      alert(data.message || "Update failed");
      return;
    }

    alert("Student updated successfully");
    navigate("/students");
  };

  if (loading) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div className="register-page">
      <h2>Edit Student Details</h2>

      <form onSubmit={handleSubmit} className="register-form">
        <label>Student ID</label>
        <input value={form.student_id} disabled />

        <label>First Name</label>
        <input name="first_name" value={form.first_name || ""} onChange={handleChange} />

        <label>Surname</label>
        <input name="surname" value={form.surname || ""} onChange={handleChange} />

        <label>Father's Name</label>
        <input name="fathers_name" value={form.fathers_name || ""} onChange={handleChange} />

        <label>Mother's Name</label>
        <input name="mothers_name" value={form.mothers_name || ""} onChange={handleChange} />

        <label>Roll Number</label>
        <input name="roll_no" value={form.roll_no || ""} onChange={handleChange} />

        <label>Aadhar</label>
        <input name="aadhar_id" value={form.aadhar_id || ""} onChange={handleChange} />

        <label>ABC ID</label>
        <input name="abc_id" value={form.abc_id || ""} onChange={handleChange} />

        <label>Date of Birth</label>
        <input type="date" name="date_of_birth" value={form.date_of_birth || ""} onChange={handleChange} />

        <label>Gender</label>
        <select name="gender" value={form.gender || ""} onChange={handleChange}>
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <label>Student Phone</label>
        <input name="student_phone" value={form.student_phone || ""} onChange={handleChange} />

        <label>Parent Phone</label>
        <input name="parent_phone" value={form.parent_phone || ""} onChange={handleChange} />

        <label>Parent Email</label>
        <input name="parent_email" value={form.parent_email || ""} onChange={handleChange} />

        <label>Address</label>
        <textarea name="address" value={form.address || ""} onChange={handleChange} />

        <button type="submit">Update Student</button>
      </form>
    </div>
  );
}
