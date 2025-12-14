const API_BASE = "http://localhost:3000/api";

import { useEffect, useState } from "react";
import "../styles/studentForm.css";

const currentYear = new Date().getFullYear();

const getAcademicYear = (year) => `${year}-${String(year + 1).slice(2)}`;

export default function RegisterStudent() {
  const [form, setForm] = useState({
    first_name: "",
    fathers_name: "",
    mothers_name: "",
    surname: "",
    roll_no: "",
    aadhar_id: "",
    abc_id: "",
    date_of_birth: "",
    gender: "",
    student_phone: "",
    parent_phone: "",
    parent_email: "",
    caste: "",
    religion: "",
    address: "",
    branch: "",
    semester: 1,
    division: "",
    admission_year: currentYear,
    graduation_year: currentYear + 4,
    academic_year: getAcademicYear(currentYear),
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      graduation_year: Number(prev.admission_year) + 4,
      academic_year: getAcademicYear(Number(prev.admission_year)),
    }));
  }, [form.admission_year]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
try {
  const res = await fetch("http://localhost:3000/api/students", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });

  const data = await res.json();

  if (!res.ok) {
    if (res.status === 409) {
      alert(`Duplicate value for ${data.field}`);
      return;
    }
    if (res.status === 400) {
      alert(data.errors.join("\n"));
      return;
    }

    alert(data.message || "Something went wrong");
    return;
  }

  alert("Student created successfully");
} catch (err) {
  alert("Backend not reachable");
}
};
  return (
    <div className="form-wrapper">
      <h2>Student Details</h2>

      <form className="form-grid" onSubmit={handleSubmit}>
        <div>
          <label>First Name *</label>
          <input name="first_name" value={form.first_name} onChange={handleChange} required />
        </div>

        <div>
          <label>Father's Name *</label>
          <input name="fathers_name" value={form.fathers_name} onChange={handleChange} required />
        </div>

        <div>
          <label>Mother's Name *</label>
          <input name="mothers_name" value={form.mothers_name} onChange={handleChange} required />
        </div>

        <div>
          <label>Surname *</label>
          <input name="surname" value={form.surname} onChange={handleChange} required />
        </div>

        <div>
          <label>Roll Number *</label>
          <input name="roll_no" value={form.roll_no} onChange={handleChange} required />
        </div>

        <div>
          <label>Aadhar Number *</label>
          <input name="aadhar_id" value={form.aadhar_id} onChange={handleChange} required />
        </div>

        <div>
          <label>ABC ID</label>
          <input name="abc_id" value={form.abc_id} onChange={handleChange} />
        </div>

        <div>
          <label>Date of Birth *</label>
          <input type="date" name="date_of_birth" value={form.date_of_birth} onChange={handleChange} required />
        </div>

        <div>
          <label>Gender *</label>
          <select name="gender" value={form.gender} onChange={handleChange} required>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label>Student Phone *</label>
          <input name="student_phone" value={form.student_phone} onChange={handleChange} required />
        </div>

        <div>
          <label>Parent Phone *</label>
          <input name="parent_phone" value={form.parent_phone} onChange={handleChange} required />
        </div>

        <div>
          <label>Parent Email</label>
          <input name="parent_email" value={form.parent_email} onChange={handleChange} />
        </div>

        <div>
          <label>Caste</label>
          <input name="caste" value={form.caste} onChange={handleChange} />
        </div>

        <div>
          <label>Religion</label>
          <input name="religion" value={form.religion} onChange={handleChange} />
        </div>

        <div className="full-width">
          <label>Address *</label>
          <textarea name="address" value={form.address} onChange={handleChange} required />
        </div>

        <div>
          <label>Branch *</label>
          <input name="branch" value={form.branch} onChange={handleChange} required />
        </div>

        <div>
          <label>Semester *</label>
          <input type="number" name="semester" value={form.semester} onChange={handleChange} required />
        </div>

        <div>
          <label>Division</label>
          <input name="division" value={form.division} onChange={handleChange} />
        </div>

        <div>
          <label>Admission Year *</label>
          <input type="number" name="admission_year" value={form.admission_year} onChange={handleChange} required />
        </div>

        <div>
          <label>Graduation Year *</label>
          <input type="number" name="graduation_year" value={form.graduation_year} disabled />
        </div>

        <div>
          <label>Academic Year *</label>
          <input name="academic_year" value={form.academic_year} disabled />
        </div>

        <div className="full-width">
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}
