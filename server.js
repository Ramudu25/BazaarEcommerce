const express = require("express");
const app = express();
// const db = require("./db");
// const bcrypt = require("bcryptjs");
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");
const cookieparser = require("cookie-parser");
const cors = require("cors");
app.use(express.json());

app.use(cookieparser());
// Route.use(express.json())

// app.use(express.json())
// Route.use(
//   cors({
//     origin: "http://localhost:3000",
//   })
// );
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     const username = req.body.name;
//     const folderpath = path.join(__dirname,  "uploads", username);
//     if (!fs.existsSync(folderpath)) {
//       fs.mkdirSync(folderpath, { recursive: true });
//     }
//     cb(null, folderpath);
//   },
//   filename: function (req, file, cb) {
//     cb(null, file.originalname.split(" ").join(""));
//   },
// });
// const upload = multer({ storage });

// app.post("/register", upload.single("image"), async (req, res) => {
//   try {
//     const { name, email, password } = req.body;
//     const [existing] = await db.query("SELECT * FROM users WHERE email = ?", [
//       email,
//     ]);
//     if (existing.length > 0)
//       return res.status(400).json({ msg: "User already exists" });

//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, salt);

//     const [result] = await db.query(
//       "INSERT INTO users (name, email, password, profile_image) VALUES (?, ?, ?, ?)",
//       [name, email, hashedPassword, req.file ? req.file.filename : null]
//     );

//     res.json({
//       msg: "User registered successfully",
//       userId: result.insertId,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ msg: "Server error" });
//   }
// });

// app.post("/login", async (req, res) => {
//     console.log(req.body);
//   const { email, password } = req.body;
//   const [results] = await db.query("SELECT * FROM users WHERE email = ?", [
//     email,
//   ]);
//   if (results.length === 0) {
//     return res.status(401).json({ message: "User not found" });
//   }
//   const user = results[0];
//   const status = await bcrypt.compare(password, user.password);

//   if (status) {
//     res.json({
//       message: "Login successful",
//       user: { id: user.id, email: user.email },
//     });
//   } else {
//     res.status(401).json({ message: "Invalid Password" });
//   }
// });

app.use("/", require("./Routes/Route"));

app.listen(6664,"0.0.0.0", () => {
  console.log("app is listening at 6664");
});
