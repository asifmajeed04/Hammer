const User=require('../Models/loginModels');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcryptjs');

const ADMIN_EMAIL="asif@gmail.com";

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Prevent admin email from registering again
    if (email === ADMIN_EMAIL) {
      return res.status(400).json({ message: "This email is reserved for Admin" });
    }

    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: "User already exists" });

    user = new User({ name, email, password });
    await user.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    
    if (email === ADMIN_EMAIL) {
      
      if (password !== "Ashik@3") {
        return res.status(400).json({ message: "Invalid Admin credentials" });
      }

      const token = jwt.sign(
        { email: ADMIN_EMAIL, role: "admin" },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );
      return res.json({ token, role: "admin" });
    }

    // Normal user
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, email: user.email, role: "user" },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({ token, role: "user" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};