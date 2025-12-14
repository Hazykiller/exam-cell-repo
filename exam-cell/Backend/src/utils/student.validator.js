exports.validateCreateStudent = (data) => {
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
    if (!data[field]) {
      errors.push(`${field} is required`);
    }
  });

  if (data.student_phone && !/^\d{10}$/.test(data.student_phone)) {
    errors.push("student_phone must be exactly 10 digits");
  }

  if (data.parent_phone && !/^\d{10}$/.test(data.parent_phone)) {
    errors.push("parent_phone must be exactly 10 digits");
  }

  if (data.aadhar_id && !/^\d{12}$/.test(data.aadhar_id)) {
    errors.push("aadhar_id must be exactly 12 digits");
  }

  if (data.semester && isNaN(Number(data.semester))) {
    errors.push("semester must be a number");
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
