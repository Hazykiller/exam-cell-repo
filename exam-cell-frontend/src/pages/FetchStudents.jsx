import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/fetchStudents.css";

const API_BASE = "http://localhost:3000/api/students";

export default function FetchStudents() {
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    admission_year: "",
    branch: "",
    semester: "",
    academic_year: "",
    prn_number: "",
    aadhar_id: "",
  });

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);

    const query = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v) query.append(k, v);
    });

    try {
      const res = await fetch(`${API_BASE}?${query.toString()}`);
      const json = await res.json();
      setStudents(json.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;

    try {
      await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      setStudents((prev) => prev.filter((s) => s.student_id !== id));
    } catch (e) {
      alert("Delete failed");
    }
  };

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="fetch-page">
      <h2>Fetch Students</h2>

      {/* FILTERS */}
      <div className="filter-box">
        <h3>Filters</h3>
        <div className="filter-grid">
          <input name="admission_year" placeholder="Admission Year" onChange={handleChange} />
          <input name="branch" placeholder="Branch" onChange={handleChange} />
          <input name="semester" placeholder="Semester" onChange={handleChange} />
          <input name="academic_year" placeholder="Academic Year" onChange={handleChange} />
          <input name="prn_number" placeholder="PRN Number" onChange={handleChange} />
          <input name="aadhar_id" placeholder="Aadhar Number" onChange={handleChange} />
        </div>
        <button onClick={fetchStudents}>Search</button>
      </div>

      {/* TABLE */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th className="sticky-col col-id">ID</th>
              <th className="sticky-col col-roll">Roll No</th>
              <th className="sticky-col col-prn">PRN</th>
              <th className="sticky-col col-name">Name</th>
              <th>Father Name</th>
              <th>Mother Name</th>
              <th>Branch</th>
              <th>Semester</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>Student Phone</th>
              <th>Parent Phone</th>
              <th>Parent Email</th>
              <th>Aadhar</th>
              <th>ABC ID</th>
              <th>Caste</th>
              <th>Religion</th>
              <th>Address</th>
              <th>Admission Year</th>
              <th>Graduation Year</th>
              <th>Academic Year</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan="21">Loading...</td>
              </tr>
            )}

            {!loading && students.length === 0 && (
              <tr>
                <td colSpan="21">No students found</td>
              </tr>
            )}

            {students.map((s) => (
              <tr key={s.student_id}>
                <td className="sticky-col col-id">{s.student_id}</td>
                <td className="sticky-col col-roll">{s.roll_no}</td>
                <td className="sticky-col col-prn">{s.prn_number}</td>
                <td className="sticky-col col-name">
                  {s.first_name} {s.surname}
                </td>
                <td>{s.fathers_name}</td>
                <td>{s.mothers_name}</td>
                <td>{s.branch}</td>
                <td>{s.semester}</td>
                <td>{s.gender || "-"}</td>
                <td>{s.date_of_birth?.slice(0, 10)}</td>
                <td>{s.student_phone}</td>
                <td>{s.parent_phone}</td>
                <td>{s.parent_email || "-"}</td>
                <td>{s.aadhar_id}</td>
                <td>{s.abc_id || "-"}</td>
                <td>{s.caste || "-"}</td>
                <td>{s.religion || "-"}</td>
                <td>{s.address}</td>
                <td>{s.admission_year}</td>
                <td>{s.graduation_year}</td>
                <td>{s.academic_year}</td>
                <td>{new Date(s.created_at).toLocaleString()}</td>
                <td>
                  <button onClick={() => navigate(`/students/edit/${s.student_id}`)}>
                    Edit
                  </button>{" "}
                  <button onClick={() => handleDelete(s.student_id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
