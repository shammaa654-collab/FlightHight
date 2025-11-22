const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");

const app = express();
const routes = require("./routes/routes"); // <-- Correct path

const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static("public"));

app.use(
  session({
    secret: "your_secret_key",
    resave: false,
    saveUninitialized: false,
  })
);

// Use routes
app.use("/", routes);

app.listen(PORT, () => {
  console.log(`🚀 Server is flying on port ${PORT}`);
});
