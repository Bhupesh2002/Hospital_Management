const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    patientId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Patient",
        required:true,
    },
    doctorName:{
        type:String,
        required:true,
    },
    appointmentDate:{
        type:Date,
        required:true,
    },
    appointmentTime:{
        type:String,
        required:true,
    },
    reason:{
        type:String,
        required:true,
    },
    status:{
        type:String,
        enum:["Pending","Completed","Cancelled"],
        default:"Pending",
    },
},{timestamps:true});

module.exports = mongoose.model("Appointment",appointmentSchema);