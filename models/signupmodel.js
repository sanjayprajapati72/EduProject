
import mongoose from "mongoose";

const signupSchema = new mongoose.Schema({
  full_name: String,
  email:String,
  password: String,
  cpassword: String
});

const signupUser = mongoose.model("signupUser", signupSchema);
export default signupUser;

