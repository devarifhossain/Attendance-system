const express = require("express");
const connectDB = require("./dbConnect");
const User = require("./models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authenticate = require("./middleware/authenticate");
const app = express();
app.use(express.json());

/**
 * Description placeholder
 *Start
name, email, password, from input
if name && email && password is invalid:
return 400 error
user = find user with email
if user found
return 404 error
hash = passworde hash
user - save name , email , hash pass to user model
return 201
end */

app.post("/register", async (req, res, next) => {
  /**
 * Description placeholder
 *Requsit input source
 - req body
 - req param
 - req query
 - req header
 - req cookies
 */
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Invalid Data" });
  }

  try {
    let user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({ message: "User Already Exist.." });
    }

    user = new User({ name, email, password });
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    user.password = hash;
    await user.save();

    return res.status(201).json({ message: "user Created Succefully", user });
  } catch (error) {
    next(error);
  }
});

app.post("/login", async (req, res, next) => {
  /**

  Start
from input Email , password

user = find user with email 
if user not found 
return 404 error
if password not equal to hash 
return 404 error 
token = generate token using user 
return token 
 */
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "Invalid Credentials" });
    }

    const validPassword = bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(404).json({ message: "Invalid Credentials" });
    }
    delete user._doc.password;
    //TODO: JSON web token Create
    const token = jwt.sign(user._doc, "secret-key", { expiresIn: "10s" });
    return res.status(200).json({ message: "login successfull", token });
  } catch (error) {
    next(error);
  }
});

app.get("/privet", authenticate, (req, res) => {
  console.log("i am the user : ", req.user);
  return res.status(201).json({ message: "i am privet route" });
});
app.get("/public", (req, res) => {
  res.status(201).json({ message: "i am public route" });
});

app.get("/", (_req, res) => {
  res.send("thank you ");
});

app.use((err, req, res, next) => {
  console.log(err);
  res.status(500).json({ message: "Server error occurred" });
});

connectDB("mongodb://localhost:27017/attendance-system")
  .then(() => {
    console.log("Database Connected..");
    app.listen(4000, () => {
      console.log("I'm listening on port 4000");
    });
  })
  .catch((e) => {
    console.log(e);
  });
