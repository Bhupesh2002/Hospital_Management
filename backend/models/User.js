const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    }
},{timestamps:true});

userSchema.pre("save",async function(){
    if(!this.isModified("password")) return ;
    const saltrounds = Number(process.env.SALT_ROUNDS);
    const salt = await bcrypt.genSalt(saltrounds);
    this.password = await bcrypt.hash(this.password,salt);
    
});


module.exports = mongoose.model("User",userSchema);