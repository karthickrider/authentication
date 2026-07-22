import mongoose, { model } from "mongoose";

const userSchema = mongoose.Schema({
    email : {
        type : String,
        required : [true, "Email is required"],
        minLength : [5, "Email must be minimum 5 characters"],
        trim : true,
        unique : [true,"Email must be unique!"],
        lowercase : true
    },
    password : {
        type : String,
        required : [true, "Password is required"],
        trim : true,
        select : false
    },
    verified: {
        type : Boolean,
        default : false
    },
    verificationCode: {
        type : String,
        default : false
    },
    verificationCodeValidation: {
        type : String,
        default : false
    },
    forgotPasswordCode: {
        type : String,
        default : false
    },
    forgotPasswordCodeValidation: {
        type : Number,
        default : false
    }
},
{
    timestamps : true
})

const User = model("User",userSchema);
export default User;