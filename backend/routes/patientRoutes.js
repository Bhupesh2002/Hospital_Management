const express = require("express");
const protect = require("../middleware/authMiddleware");
const { getPatients, addPatient, updatePatient, deletePatient, getPatientById } = require("../controllers/patientController");

const router = express.Router();

router.get("/",protect, getPatients);
router.post("/",protect,addPatient);
router.get("/:id",protect,getPatientById);
router.put("/:id",protect,updatePatient);
router.delete("/:id",protect,deletePatient);

module.exports = router;