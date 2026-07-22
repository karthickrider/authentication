import jwt from "jsonwebtoken";
import { signInSchema, signUpSchema } from "../middlewares/validator.js";
import User from "../model/usersModel.js";
import { doHash, doHashValidation } from "../utils/hashing.js";

export const SignUp = async (req, res) => {
  const { email, password } = req.body;
  try {
    const { error, value } = signUpSchema.validate({ email, password });

    if (error) {
      return res
        .status(401)
        .json({ success: false, message: error?.details[0].message });
    }
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res
        .status(401)
        .json({ success: false, message: "User already exist!" });
    }

    const hashedPassword = await doHash(password, 12);

    const newUser = new User({
      email,
      password: hashedPassword,
    });
    const data = await newUser.save();
    data.password = undefined;
    res.status(201).json({
      success: true,
      message: "Your account has been created successfully",
      data,
    });
  } catch (error) {
    res.status(400).json({ message: error?.message });
  }
};

export const signIn = async (req, res) => {
  const { email, password } = req.body;
  try {
    const { error, value } = signInSchema.validate({ email, password });
    if (error) {
      return res.status(401).json({ message: error.details[0].message });
    }

    const existingUser = await User.findOne({ email }).select("+password");

    if (!existingUser) {
      return res.status(401).json({ message: "User does no exits!" });
    }

    const result = await doHashValidation(password, existingUser.password);
    if (!result) {
      return res.status(401).json({ message: "Invalid credentials!" });
    }
    const token = jwt.sign(
      {
        userId: existingUser._id,
        email: existingUser.email,
        verified: existingUser.verified,
      },
      process.env.TOKEN_SECRET,
      { expiresIn: "8h" }
    );

    res
      .cookie("Authorization", "Bearer" + token, {
        expires: new Date(Date.now() + 8 * 3600000),
        httpOnly: process.env.NODE_ENV === "production",
        secure: process.env.NODE_ENV === "production",
      })
      .json({ success: true, token, message: "Logged in Successfully" });
  } catch (error) {
    res.status(401).json({ message: error?.message });
  }
};

export const signOut = async (req, res) => {
  res
    .clearCookie("Authorization")
    .status(200)
    .json({ success: true, message: "Logged out Successfully" });
};


export const sendVerificationCode = async(req,res) => {
    const {email} = req.body;
    const existingUser = await User.findOne({email})

    if(!existingUser) {
        res.status(404).json({message : "User does not exists!"})
    }
    if(existingUser.verified){
        res.status(400).json({message : "You are already verified."})
    }
    const codeValue = Math.floor(Math.random() * 1000000).toString()
}
