require("dotenv").config();
const express=require("express");
const methodOverride = require("method-override");
const cookieParser = require("cookie-parser");

const connectDB=require("./db/config");
const classRouter= require("./routers/classRouter");
const userRouter= require("./routers/userRouter");
const authRouter = require("./routers/authRouter");
const errorHandler = require("./middlewares/errorHandler");
const attachUser = require("./middlewares/attachUser");

const app=express();
connectDB();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); 
app.use(methodOverride("_method"));
app.use(cookieParser());

app.use(express.static("public"));

app.use(attachUser);

app.get("/", (req, res) => {
  res.render("home");
});

app.use("/classes", classRouter);
app.use("/users", userRouter);
app.use("/auth", authRouter);


app.use((req, res) => {
  res.status(404).render("errors/error", {
    message: "Page not found",
    statusCode: 404,
  });
});

app.use(errorHandler);

app.listen(process.env.PORT,()=>{ 
      console.log("Server running...");
});


