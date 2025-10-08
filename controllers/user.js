const path = require("path");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../models/user");

const getLoginPage = (req, res) => {
  res.sendFile(path.join(__dirname, "../", "public", "views", "login.html"));
};

function generateAccessToken(id, email) {
  return jwt.sign({ userId: id, email: email }, process.env.SECRET_KEY);
}

const postUserSignUp = async (req, res) => {
  const { name, email, phone, password } = req.body;

  try {
    const userExists = await User.findOne({ email: email });
    if (userExists) {
      return res
        .status(409).json({success:false,message:"Email or phonenumber already exists please login"})
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
    });

    res
      .status(200)
      .send(`<script>alert('User Created Successfully!'); window.location.href='/'</script>`);
  } catch (err) {
    console.log(err);
    res.status(500).send("Internal Server Error");
  }
};

const postUserLogin = async (req, res, next) => {
  const { loginIdentifier, password } = req.body; // Rename to indicate email or phone

  try {
    // Search by email or phone
    const user = await User.findOne({ 
      $or: [{ email: loginIdentifier }, { phone: loginIdentifier }]
    });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User doesn't Exist!",
      });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Password Incorrect!",
      });
    }

    const token = generateAccessToken(user._id, user.email);
    res.status(200).json({
      success: true,
      message: "Login Successful!",
      token: token,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Something went wrong!" });
  }
};

module.exports = {
    getLoginPage,
    postUserLogin,
    postUserSignUp
}