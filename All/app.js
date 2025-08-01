// // const express = require("express");
// // const bodyParser = require("body-parser");
// // const multer = require("multer");
// // const path = require("path");

// // const app = express();
// // const PORT = 3000;

// // // Middleware
// // app.use(bodyParser.urlencoded({ extended: true }));
// // app.use(express.static("public"));
// // app.use("/uploads", express.static("uploads"));
// // app.set("view engine", "ejs");

// // // Multer Configuration for Image Upload
// // const storage = multer.diskStorage({
// //   destination: function (req, file, cb) {
// //     cb(null, "uploads/");
// //   },
// //   filename: function (req, file, cb) {
// //     cb(null, Date.now() + "-" + file.originalname);
// //   },
// // });
// // const upload = multer({ storage: storage });

// // // Temporary event storage (Lost on server restart)
// // let events = [];

// // // Admin Page
// // app.get("/admin", (req, res) => {
// //   res.render("admin");
// // });

// // // Handle Event Creation
// // app.post("/admin", upload.single("image"), (req, res) => {
// //   const { name, date, time, location } = req.body;
// //   const imagePath = req.file ? "/uploads/" + req.file.filename : null;

// //   events.push({ name, date, time, location, image: imagePath });

// //   res.redirect("/");
// // });

// // // Home Page (Display Events)
// // app.get("/", (req, res) => {
// //   res.render("index", { events });
// // });

// // // Start Server
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on http://localhost:${PORT}`);
// // });


const express = require("express");
const bodyParser = require("body-parser");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));
app.set("view engine", "ejs");

// Multer Configuration for Image Upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage: storage });

// Temporary storage
let events = [];

// Admin Page
app.get("/admin", (req, res) => {
  res.render("admin");
});

// Handle Event Creation
app.post("/admin", upload.single("image"), (req, res) => {
  const { name, startDate, endDate, startTime, endTime, location, email } = req.body;
  const imagePath = req.file ? "/uploads/" + req.file.filename : null;

  events.push({ name, startDate, endDate, startTime, endTime, location, email, image: imagePath });

  res.redirect("/");
});

// Home Page
app.get("/", (req, res) => {
  res.render("index", { events });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});




