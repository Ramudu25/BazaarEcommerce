const express = require("express");
const Route = express.Router();
const db = require("../db");
const bcrypt = require("bcryptjs");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const cors = require("cors");
const jwt = require("jsonwebtoken");
require("dotenv").config()
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const GitHubStrategy = require("passport-github2").Strategy;
// const jwt = require("jsonwebtoken");

const cookieparser = require("cookie-parser");
const { log } = require("console");

Route.use(cookieparser());
Route.use(express.json());

// // app.use(express.json())

const JWT_SECRET = "jwt_secret_key";

passport.use(
  new GoogleStrategy(
    {
      clientID:process.env.GOOGLE_CLIENT_ID,
      clientSecret:process.env.GOOGLE_CLIENT_SECERT,
      callbackURL: "http://localhost:6664/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      console.log("40", profile);
      // Check if user exists in db
      try {
        const [results] = await db.query("SELECT * FROM users WHERE email=?", [
          profile.emails?.[0]?.value,
        ]);

        if (results.length > 0) {
          // User exists
          return done(null, results[0]);
        } else {
          // Insert new user
          const newUser = {
            name: profile.displayName,
            email: profile.emails?.[0]?.value || null,
            password: null,
            profile_image: profile.photos?.[0]?.value || null,
          };
          const [insertResult] = await db.query(
            "INSERT INTO users SET ?",
            newUser
          );
          newUser.id = insertResult.insertId;

          return done(null, newUser);
        }
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECERT,
      callbackURL: "/auth/github/callback",
      scope: ["user:email"],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const [results] = await db.query("SELECT * FROM users WHERE email=?", [
          profile.emails[0].value,
        ]);

        if (results.length > 0) {
          return done(null, results[0]);
        } else {
          // Insert new user
          const email =
            profile.emails && profile.emails.length > 0
              ? profile.emails[0].value
              : null;
          const newUser = {
            name: profile.displayName,
            email: email,
            profile_image: profile.photos?.[0]?.value || null,
          };
          const [insertResult] = await db.query(
            "INSERT INTO users SET ?",
            newUser
          );
          newUser.id = insertResult.insertId;
          return done(null, newUser);
        }
      } catch (error) {
        return done(error, null);
      }
    }
  )
);
Route.use(passport.initialize());

passport.serializeUser((user, done) => {
  done(null, user);
});
passport.deserializeUser((id, done) => {
  try {
    const results = db.query("SELECT * FROM users WHERE id = ?", [id]);
    if (results.length === 0) return done(null, false);
    done(null, results[0]);
  } catch (error) {
    return done(error);
  }
});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const username = req.body.name;
    const folderpath = path.join(__dirname, "..", "uploads", username);
    if (!fs.existsSync(folderpath)) {
      fs.mkdirSync(folderpath, { recursive: true });
    }
    cb(null, folderpath);
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname.split(" ").join(""));
  },
});
const upload = multer({ storage });
// const secretkey = process.env.SECRET_KEY;

Route.post("/register", upload.single("image"), async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const [existing] = await db.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    if (existing.length > 0)
      return res.status(400).json({ msg: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const [result] = await db.query(
      "INSERT INTO users (name, email, password, profile_image) VALUES (?, ?, ?, ?)",
      [name, email, hashedPassword, req.file ? req.file.filename : null]
    );

    res.json({
      msg: "User registered successfully",
      userId: result.insertId,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

Route.post("/login", async (req, res) => {
  console.log("64 token data", req.body);
  const { email, password } = req.body;
  const [results] = await db.query("SELECT * FROM users WHERE email = ?", [
    email,
  ]);
  if (results.length === 0) {
    return res.status(401).json({ message: "User not found" });
  }
  const user = results[0];
  const status = await bcrypt.compare(password, user.password);

  if (status) {
    const token = jwt.sign({ user_id: user.id, name: user.name }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        profile_image: user.profile_image,
      },
    });
  } else {
    res.status(401).json({ message: "Invalid Password" });
  }
});

// const authenticate = (req, res, next) => {
//   let token = null;

//   const authHeader = req.headers["authorization"];
//   if (authHeader) {
//     token = authHeader.split(" ")[1];
//   } else if (req.cookies && req.cookies.token) {
//     token = req.cookies.token;
//   }

//   if (!token) return res.status(401).send({ error: "Access denied" });

//   try {
//     const decoded = jwt.verify(token, JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch (err) {
//     return res.status(403).send({ error: "Invalid token" });
//   }
// };
const authenticate = (req, res, next) => {
  let token = null;

  const authHeader = req.headers["authorization"];
  if (authHeader) {
    token = authHeader.split(" ")[1];
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) return res.status(401).send({ error: "Access denied" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // ✅ user info now available in all protected routes
    next();
  } catch (err) {
    return res.status(403).send({ error: "Invalid token" });
  }
};

Route.get("/token", authenticate, async (req, res) => {
  // console.log("220",req.user)
  let userid=req.user.id;

  try {
    const userquery = `SELECT * FROM users WHERE id=?`;
    const result = await db.query(userquery, [userid]);
    console.log("225", result[0]);
    res.send(result);
  } catch (err) {
    console.log("227 error", err);
  }
});

Route.get(
  "/auth/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    prompt: "select_account consent",
  })
);

Route.get(
  "/auth/github",
  passport.authenticate("github", {
    scope: ["user:email"],
    prompt: "select_account consent",
  })
);

Route.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    failureRedirect: "http://localhost:3000/login",
    session: false,
  }),
  (req, res) => {
    const token = jwt.sign(
      { id: req.user.id, email: req.user.email },
      JWT_SECRET,
      { expiresIn: "1h" }
    );
    const decoded = jwt.decode(token);

    res.cookie("token", token, { httpOnly: false, secure: false });
    // res.cookie("email", req.user.email);
    // res.cookie("tokenExpiry", decoded.exp * 1000);
    res.redirect("http://localhost:3000/home");
  }
);

Route.get(
  "/auth/github/callback",
  passport.authenticate("github", {
    failureRedirect: "http://localhost:3000/login",
    session: false,
  }),
  (req, res) => {
    const token = jwt.sign(
      { id: req.user.id, email: req.user.email },
      JWT_SECRET,
      { expiresIn: "1h" }
    );
    const decoded = jwt.decode(token);

    res.cookie("token", token, { httpOnly: false, secure: false });
    // res.cookie("tokenExpiry", decoded.exp * 1000);
    // res.cookie("email", req.user.email);
    res.redirect("http://localhost:3000/home");
  }
);

Route.get("/categories", async (req, res) => {
  try {
    const categoryquery = "SELECT * FROM categories";
    const [result] = await db.query(categoryquery);
    // console.log("85", result);
    res.send(result);
  } catch (err) {
    console.log("error is occured", err);
  }
});

Route.get("/topdeals", async (req, res) => {
  try {
    let query = "";
    let params = [];
    if (req.query.category_id) {
      query = "SELECT * FROM products WHERE category_id = ?";
      params = [req.query.category_id];
    } else {
      query = "SELECT * FROM products WHERE is_top_deal = ?";
      params = [1];
    }
    const [result] = await db.query(query, params);
    res.send(result);
  } catch (err) {
    console.log("error is occured", err);
  }
});

Route.get("/dealsonappliances", async (req, res) => {
  try {
    let query = "";
    let params = [];
    if (req.query.category_id) {
      query = `SELECT * FROM appliance_deals where category_id=?`;
      params = [req.query.category_id];
    } else {
      query = "SELECT * FROM appliance_deals";
    }

    const [result] = await db.query(query, params);
    res.send(result);
  } catch (err) {
    console.log("error", err);
  }
});

Route.get("/homedeals", async (req, res) => {
  console.log("119", req.query.LIMIT);
  const querylimit = req.query.LIMIT;
  const start = Number(req.query.LIMIT) - 4;

  try {
    const appliancesquery =
      "SELECT * FROM home_deals where deal_id BETWEEN ? AND  ?";
    console.log("119", querylimit, typeof querylimit);
    const [result] = await db.query(appliancesquery, [
      start,
      Number(querylimit),
    ]);
    res.send(result);
  } catch (err) {
    console.log("error", err);
  }
});

Route.get("/singleproduct/:table/:id", async (req, res) => {
  try {
    const { table, id } = req.params;

    const idColumns = {
      products: "product_id",
      appliance_deals: "deal_id",
      top_deals: "deal_id",
      home_deals: "deal_id",
    };

    if (!idColumns[table]) {
      return res.status(400).send("Invalid table name");
    }

    const idColumn = idColumns[table];
    const query = `SELECT * FROM ${table} WHERE ${idColumn} = ?`;

    const [result] = await db.query(query, [id]);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error retrieving product");
  }
});

Route.get("/reviews/:table/:id", async (req, res) => {
  const { table, id } = req.params;

  try {
    const reviewquery = `SELECT * FROM  reviews WHERE table_name=? AND product_id=? ORDER BY created_at DESC`;
    const [result] = await db.query(reviewquery, [table, id]);
    res.send(result);
  } catch (error) {
    console.log("error has occred at the reviews time", error);
  }
});

Route.post("/reviews", async (req, res) => {
  const { table_name, product_id, rating, comment } = req.body;

  try {
    await db.query(cls
      
      `INSERT INTO reviews (table_name, product_id, rating, comment) VALUES (?, ?, ?, ?)`,
      [table_name, product_id, rating, comment]
    );
    res.json({ success: true, message: "Review added successfully" });
  } catch (err) {
    console.error("Error adding review:", err);
    res.status(500).send("Error adding review");
  }
});

Route.post("/cart", authenticate, async (req, res) => { 
  console.log("430",req.user.id)
  try {
    const { table_name, product_id, quantity } = req.body;
    const user_id = req.user.id; // 👈 comes from JWT

    const cartquery = `SELECT * FROM cart WHERE user_id=? AND table_name=? AND product_id=?`;
    const [result] = await db.query(cartquery, [
      user_id,
      table_name,
      product_id,
    ]);
    console.log("440",result)

    if (result.length > 0) {
      // update existing product
      await db.query(
        `UPDATE cart SET quantity = quantity + ? WHERE user_id=? AND table_name=? AND product_id=?`,
        [quantity, user_id, table_name, product_id]
      );
      res.json({ message: "Quantity updated" });
    } else {
      // insert new
      await db.query(
        "INSERT INTO cart (user_id, table_name, product_id, quantity) VALUES (?, ?, ?, ?)",
        [user_id, table_name, product_id, quantity]
      );
      res.json({ message: "Item added to cart" });
    }
  } catch (err) {
    console.log("Error has occurred at the cart item posting ", err);
    res.status(500).send("Error adding to cart");
  }
});

Route.get("/cart", authenticate, async (req, res) => {
  console.log("463",req.user)
  try {
    const user_id = req.user.id; // 👈 from JWT
    const [cartRows] = await db.query("SELECT * FROM cart WHERE user_id=?", [
      user_id,
    ]);
console.log("471",cartRows)
    if (!cartRows.length) return res.json([]);

    const results = await Promise.all(
      cartRows.map(async (item) => {
        let query = "";
        if (item.table_name === "products") {
          query =
            "SELECT product_name, price, image_url FROM products WHERE product_id=?";
        } else if (item.table_name === "topdeals") {
          query =
            "SELECT product_name, price, image_url FROM topdeals WHERE product_id=?";
        } else if (item.table_name === "appliance_deals") {
          query = `
            SELECT 
              deal_description AS product_name, 
              deal_price AS price, 
              image_url 
            FROM appliance_deals 
            WHERE product_id=?`;
        } else {
          return item;
        }

        const [rows] = await db.query(query, [item.product_id]);
        console.log("496",rows)
        return { ...item, ...(rows[0] || {}) };
      })
    );

    console.log("501",results)
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching cart");
  }
});

// DELETE /cart/:id
Route.delete("/cart/:id", async (req, res) => {
  try {
    const cart_id = req.params.id;
    await db.query("DELETE FROM cart WHERE cart_id=?", [cart_id]);
    res.json({ message: "Item removed" });
  } catch (err) {
    console.log(err);
    res.status(500).send("Error removing item");
  }
});

// Route.get("/search", async (req, res) => {
//   try {
//     const name = req.query.name;

//     const query = `
//       SELECT product_id, product_name, price, image_url, 'products' AS table_name
//       FROM products WHERE product_name LIKE ?
//       UNION
//       SELECT product_id, product_name, price, image_url, 'appliance_deals' AS table_name
//       FROM appliance_deals WHERE product_name LIKE ?
//       UNION
//       SELECT product_id, product_name, price, image_url, 'topdeals' AS table_name
//       FROM topdeals WHERE product_name LIKE ?;
//     `;

//     const [rows] = await db.query(query, [`%${name}%`, `%${name}%`, `%${name}%`]);

//     res.json(rows);
//   } catch (err) {
//     console.log("Error in search API:", err);
//     res.status(500).send("Server Error");
//   }
// });

// search route
Route.get("/search", async (req, res) => {
  const searchTerm = req.query.name;
  if (!searchTerm) {
    return res.status(400).json({ message: "Search term is required" });
  }

  try {
    const sql = `
      SELECT product_id, product_name, price, image_url, 'products' AS table_name
      FROM products
      WHERE LOWER(product_name) LIKE ?

      UNION

      SELECT product_id, deal_description AS product_name, deal_price AS price, image_url, 'appliance_deals' AS table_name
      FROM appliance_deals
      WHERE LOWER(deal_description) LIKE ?

      UNION

      SELECT deal_id AS product_id, title AS product_name, price, image_url, 'home_deals' AS table_name
      FROM home_deals
      WHERE LOWER(title) LIKE ?;
    `;

    // Add % for partial matching
    const likeQuery = `%${searchTerm.toLowerCase()}%`;

    const [results] = await db.query(sql, [likeQuery, likeQuery, likeQuery]);

    if (results.length === 0) {
      return res.status(404).json({ message: "No products found" });
    }

    res.json(results);
  } catch (error) {
    console.error("Error searching products:", error);
    res.status(500).json({ message: "Server error" });
  }
});

Route.get("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: false,
    // sameSite: "lax",
    secure: false, // true if using https
  });
  console.log("bhjbhjbjk");
  res.send("Cleared");
});

module.exports = Route;
