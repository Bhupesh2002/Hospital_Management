const Appointment = require("../models/Appointment");
const Patient = require("../models/Patient");

const getAppointments = async(req,res) => {
    try{
        const appointments = await Appointment.find({
            userId:req.user.id
        }).populate("patientId","name age gender");
        res.status(200).json(appointments);
    }
    catch(error){
        console.error("Appointments Error",error.message);
        res.statu(500).json({message:"Server Error"});
    }
}


const getAppointmentById = async(req,res) => {
    try{
        const appointment = await Appointment.findOne({ _id:req.params.id ,userId:req.user.id });
        if(!appointment){
            return res.status(404).json({ message: "Appointment not found" });
        }
        res.json(appointment);
    }
    catch(error){
        return res.status(500).json({ message: "Server Error" });
    }
}

const bookAppointment = async(req,res) => {
    try{
        const { patientId, doctorName, appointmentDate, appointmentTime, reason } = req.body;
        if(!patientId || !doctorName || !appointmentDate || !appointmentTime || !reason){
            return res.status(400).json({message:"All Fields are Required"});
        }
        const patient = await Patient.findOne({
            _id:patientId,
            userId:req.user.id,
        });
        if(!patient){
            return res.status(404).json({message:"Patient Not Found"});
        }
        const appointment =new Appointment({
            userId:req.user.id,
            patientId,
            doctorName,
            appointmentDate,
            appointmentTime,
            reason
        });
        await appointment.save();
        res.status(201).json({message:"Appointment booked Successfully"});
    }
    catch(error){
        console.error(error.message);
        res.status(500).json({message:"Server Error"});
    }
}

const updateAppointment = async(req,res) => {
    try{
        const appointment = await Appointment.findByIdAndUpdate({
            _id:req.params.id,
            userId:req.user.id,
        }, 
        req.body,
        { new:true });
        if(!appointment){
            return res.status(404).json({message:"Appointment not Found"});
        }
        res.status(200).json(appointment);
    }
    catch(error){
        console.error(error.message);
        res.status(500).json({message:"Server Error"});
    }
}

const cancelAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findOneAndDelete({
        _id: req.params.id,
        userId: req.user.id,
        });

        if (!appointment) {
        return res.status(404).json({ message: "Appointment not found" });
        }

        res.status(200).json({ message: "Appointment cancelled successfully" });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: "Server error" });
    }
};


module.exports = { getAppointments, bookAppointment, updateAppointment, cancelAppointment, getAppointmentById};