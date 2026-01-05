const Patient = require("../models/Patient");


const getPatients = async(req,res) => {
    try{
        const patients = await Patient.find({ userId : req.user.id });
        res.status(200).json(patients);
    }
    catch(error){
        console.error(error.message);
        res.status(500).json({message:"Server Error"});
    }
}

const getPatientById = async (req, res) => {
    try {
        const patient = await Patient.findOne({
        _id: req.params.id,
        userId: req.user.id,
        });

        if (!patient) {
        return res.status(404).json({ message: "Patient not found" });
        }

        res.status(200).json(patient);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: "Server Error" });
    }
};


const addPatient = async(req,res) => {
    try{
        const { name, age, gender, phone, city } = req.body;
        
        if(!name || !age || !gender || !phone || !city){
            return res.status(400).json({message:"All Fields are Required"});
        }

        const newPatient = new Patient({ userId: req.user.id,name,age,gender,phone,city });
        await newPatient.save();
        res.status(201).json({ message:"Patient created Successfully", patient:newPatient });
    }
    catch(error){
        console.log(error.message);
        res.status(500).json({message:"Server Error"});
    }
}

const updatePatient = async(req,res) => {
    try{
        const patient = await Patient.findOne({ _id:req.params.id,userId:req.user.id});
        if(!patient){
            return res.status(404).json({message:"Patient Not Found"});
        } 
        const updatedPatient = await Patient.findByIdAndUpdate(patient._id ,req.body,{new:true});
        res.json({patient :updatedPatient});
    }
    catch(error){
        console.log(error.message);
        res.status(500).json({message:"Server Error"});
    }
}

const deletePatient = async(req,res) => {
    try{
        const deletedpatient = await Patient.findByIdAndDelete({ _id:req.params.id ,userId:req.user._id});
        if (!deletedpatient) {
            return res.status(404).json({ message: "Patient not found" });
        }
        res.status(200).json({message:"Patient Deleted Successfully"});
    }
    catch(error){
        res.status(500).json({message:"Server Error"});
    }
}

module.exports = { getPatients, addPatient, updatePatient, deletePatient, getPatientById };
