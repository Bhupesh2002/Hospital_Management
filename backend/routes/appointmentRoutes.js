const express = require("express");
const protect = require("../middleware/authMiddleware");
const { getAppointments, bookAppointment, updateAppointment, cancelAppointment, getAppointmentById } = require("../controllers/appointmentController");

const router = express.Router();

router.get("/",protect, getAppointments);
router.post("/",protect, bookAppointment);
router.get("/:id",protect,getAppointmentById);
router.put("/:id",protect,updateAppointment);
router.delete("/:id",protect,cancelAppointment);

module.exports = router;