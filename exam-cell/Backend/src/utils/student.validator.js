exports.validateCreateStudent = (data) => {
  if (!data || typeof data !== "object" || Array.isArray(data)) return ["Expected a student record"];
  const errors = [];

  const requiredFields = [
    "first_name",
    "surname",
    "fathers_name",
    "mothers_name",
    "roll_no",
    "aadhar_id",
    "student_phone",
    "parent_phone",
    "address",
    "branch",
    "semester",
    "admission_year",
    "graduation_year",
    "academic_year",
    "date_of_birth",
  ];

  requiredFields.forEach((field) => {
    if (data[field] == null || String(data[field]).trim() === "") {
      errors.push(`${field} is required`);
    }
  });

  if (data.student_phone && (typeof data.student_phone !== "string" || !/^\d{10}$/.test(data.student_phone))) {
    errors.push("student_phone must be exactly 10 digits");
  }

  if (data.parent_phone && (typeof data.parent_phone !== "string" || !/^\d{10}$/.test(data.parent_phone))) {
    errors.push("parent_phone must be exactly 10 digits");
  }

  if (data.aadhar_id && (typeof data.aadhar_id !== "string" || !/^\d{12}$/.test(data.aadhar_id))) {
    errors.push("aadhar_id must be exactly 12 digits");
  }

  for (const field of ["admission_year", "graduation_year", "semester"]) {
    if (data[field] != null && (!/^\d+$/.test(String(data[field])) ||
        !Number.isSafeInteger(Number(data[field])) || Number(data[field]) < 1)) {
      errors.push(field + " must be a positive integer");
    }
  }

  if (
    data.admission_year &&
    data.graduation_year &&
    Number(data.admission_year) > Number(data.graduation_year)
  ) {
    errors.push("admission_year cannot be greater than graduation_year");
  }

  if (data.date_of_birth && isNaN(Date.parse(data.date_of_birth))) {
    errors.push("date_of_birth must be a valid date");
  }

  return errors;
};
