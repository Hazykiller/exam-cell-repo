const prisma = require("../db/prisma");

// CREATE STUDENT
exports.createStudent = async (data) => {
  const {
    roll_no,
    aadhar_id,
    abc_id,
    surname,
    first_name,
    fathers_name,
    mothers_name,
    date_of_birth,
    gender,
    student_phone,
    parent_phone,
    parent_email,
    caste,
    religion,
    address,
    branch,
    semester,
    division,
    admission_year,
    graduation_year,
    academic_year,
  } = data;

  const prnNumber = `PRN${Date.now()}`;

  return await prisma.student.create({
    data: {
      roll_no,
      prn_number: prnNumber,
      aadhar_id: aadhar_id.trim().slice(0, 12),
      abc_id:
        typeof abc_id === "string" && abc_id.trim().length > 0
          ? abc_id.trim().slice(0, 12)
          : null,
      surname,
      first_name,
      fathers_name,
      mothers_name,
      date_of_birth: new Date(date_of_birth),
      gender,
      student_phone: student_phone.trim().slice(0, 10),
      parent_phone: parent_phone.trim().slice(0, 10),
      parent_email,
      caste,
      religion,
      address,
      branch,
      semester: Number(semester),
      division,
      admission_year: Number(admission_year),
      graduation_year: Number(graduation_year),
      academic_year,
    },
  });
};

// UPDATE STUDENT (PRN NOT UPDATABLE)
exports.updateStudent = async (id, data) => {
  const updateData = {};
  const fields = [
    "roll_no",
    "aadhar_id",
    "abc_id",
    "surname",
    "first_name",
    "fathers_name",
    "mothers_name",
    "date_of_birth",
    "gender",
    "student_phone",
    "parent_phone",
    "parent_email",
    "caste",
    "religion",
    "address",
    "branch",
    "semester",
    "division",
    "admission_year",
    "graduation_year",
    "academic_year",
  ];

  for (const f of fields) {
    if (data[f] !== undefined) {
      updateData[f] =
        f === "date_of_birth" ? new Date(data[f]) :
        ["semester", "admission_year", "graduation_year"].includes(f) ? Number(data[f]) : data[f];
    }
  }

  return await prisma.student.update({
    where: { student_id: BigInt(id) },
    data: updateData,
  });
};

// DELETE STUDENT
exports.deleteStudent = async (id) => {
  return await prisma.student.delete({
    where: { student_id: BigInt(id) },
  });
};

// GET STUDENT BY ID
exports.getStudentById = async (id) => {
  return await prisma.student.findUnique({
    where: { student_id: BigInt(id) },
  });
};

// GET STUDENTS WITH FILTERS
exports.getStudentsByFilter = async (filters) => {
  return await prisma.student.findMany({
    where: filters,
    orderBy: { student_id: "asc" },
  });
};
