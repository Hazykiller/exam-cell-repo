const express = require("express");
const router = express.Router();
const studentController = require("../controller/student.controller");

router.get("/:id", studentController.getStudentById);
router.get("/", studentController.getStudentsByFilter);
router.post("/", studentController.createStudent);
router.put("/:id", studentController.updateStudent);    
router.delete("/:id", studentController.deleteStudent); 

module.exports = router;
