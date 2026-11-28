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

test("malformed student IDs receive HTTP 400 before database access", async t => {
  const { once } = require("node:events");
  const server = require("./src/app").listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise(resolve => server.close(resolve)));
  for (const [method, id] of [["GET", "invalid"], ["PUT", "0"], ["DELETE", "9223372036854775808"]]) {
    const url = "http://127.0.0.1:" + server.address().port + "/api/students/" + id;
    assert.equal((await fetch(url, {method})).status, 400);
  }
});

test("student search rejects malformed and repeated filters", async t => {
  const { once } = require("node:events");
  const server = require("./src/app").listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise(resolve => server.close(resolve)));
  const url = "http://127.0.0.1:" + server.address().port + "/api/students?";
  for (const query of ["semester=nope", "branch=IT&branch=CS", "admission_year=2147483648"]) {
    assert.equal((await fetch(url + query)).status, 400);
  }
});
