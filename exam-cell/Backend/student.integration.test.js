const test = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const crypto = require("node:crypto");

test("create, fetch, update and remove one disposable student", {skip: !process.env.TEST_DATABASE_URL}, async t => {
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
  const app = require("./src/app");
  const prisma = require("./src/db/prisma");
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => prisma.$disconnect());
  t.after(() => new Promise(resolve => server.close(resolve)));
  const url = "http://127.0.0.1:" + server.address().port + "/api/students";
  const digits = String(crypto.randomInt(1000000000, 9000000000));
  const data = {
    first_name: "Fixture", surname: "Example", fathers_name: "F", mothers_name: "M",
    roll_no: crypto.randomUUID(), aadhar_id: "00" + digits, student_phone: digits,
    parent_phone: digits, address: "Test", branch: "IT", semester: "5",
    admission_year: "2024", graduation_year: "2028", academic_year: "2026-27",
    date_of_birth: "2000-01-01",
  };
  const send = (path, method, body) => fetch(path, {method, headers: {"content-type": "application/json"}, body: JSON.stringify(body)});
  const created = await send(url, "POST", data);
  assert.equal(created.status, 201);
  const item = url + "/" + (await created.json()).data.student_id;
  t.after(() => prisma.student.deleteMany({where: {roll_no: data.roll_no}}));
  assert.equal((await fetch(item)).status, 200);
  const edited = await send(item, "PUT", {semester: "6"});
  assert.equal((await edited.json()).data.semester, 6);
  assert.equal((await fetch(item, {method: "DELETE"})).status, 200);
  assert.equal((await fetch(item)).status, 404);
});
