const express = require("express");
const router = express.Router();
const studentController = require("../controller/student.controller");

router.param("id", (req, res, next, id) => {
  if (!/^[1-9]\d{0,18}$/.test(id) || BigInt(id) > 9223372036854775807n) {
    return res.status(400).json({ success: false, message: "Invalid student ID" });
  }
  next();
});

router.get("/:id", studentController.getStudentById);
router.get("/", studentController.getStudentsByFilter);
router.post("/", studentController.createStudent);
router.put("/:id", studentController.updateStudent);    
router.delete("/:id", studentController.deleteStudent); 

module.exports = router;
