const studentService = require("../services/student.service");
const { validateCreateStudent } = require("../utils/student.validator");

// CREATE STUDENT
exports.createStudent = async (req, res) => {
  try {
    const errors = validateCreateStudent(req.body);

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors,
      });
    }

    const student = await studentService.createStudent(req.body);

    return res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Duplicate value",
        field: err.meta?.target?.[0],
      });
    }

    console.error("Create student error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// UPDATE STUDENT
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await studentService.updateStudent(id, req.body);

    return res.status(200).json({
      success: true,
      message: "Student updated",
      data: updated,
    });
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    if (err.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Unique constraint failed",
        field: err.meta?.target?.[0],
      });
    }

    console.error("Update student error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// DELETE STUDENT
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await studentService.deleteStudent(id);

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: deleted,
    });
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    console.error("Delete student error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// GET STUDENT BY ID
exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await studentService.getStudentById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: student,
    });
  } catch (err) {
    console.error("Get student error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// GET STUDENTS WITH FILTERS (AND logic)
exports.getStudentsByFilter = async (req, res) => {
  try {
    const filters = {};
    for (const field of ["admission_year", "branch", "semester", "academic_year", "prn_number", "aadhar_id"]) {
      const raw = req.query[field];
      if (raw === undefined) continue;
      if (typeof raw !== "string") {
        return res.status(400).json({ success: false, message: field + " requires one value" });
      }
      const value = raw.trim();
      if (!value) continue;
      if (field === "semester" || field === "admission_year") {
        if (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > 2147483647) {
          return res.status(400).json({ success: false, message: field + " requires a positive integer" });
        }
        filters[field] = Number(value);
      } else {
        filters[field] = value;
      }
    }

    const students = await studentService.getStudentsByFilter(filters);

    return res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (err) {
    console.error("Filter students error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
