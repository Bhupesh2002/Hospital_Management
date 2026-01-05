const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    name:{
        type:String,
        required:true,
    },
    age:{
        type:Number,
        required:true,
    },
    gender:{
        type:String,
        enum:["Male","Female","Other"],
        required:true,
    },
    phone:{
        type:String,
        required:true,
    },
    city:{
        type:String,
        required:true,
    }
},{ timestamps:true });

module.exports = mongoose.model("Patient",patientSchema);