const test = require("node:test");
const assert = require("node:assert/strict");
const { validateCreateStudent } = require("./src/utils/student.validator");

test("rejects a missing or non-object body", () => {
  for (const input of [null, [], undefined]) assert.ok(validateCreateStudent(input).length);
});
test("rejects coerced identifiers and fractional semesters", () => {
  const errors = validateCreateStudent({student_phone: 1000000000, semester: "2.5"});
  assert.ok(errors.some(error => error.includes("student_phone")));
  assert.ok(errors.some(error => error.includes("positive integer")));
});
