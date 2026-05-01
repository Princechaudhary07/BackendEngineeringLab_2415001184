const express=require("express");
const session=require("express-session");
const cookieParser=require("cookie-parser");

const app=express();
app.use(express.json());
app.use(cookieParser());

app.use(
  session({
    secret:"secretKey",
    resave:false,
    saveUninitialized:true,
  })
);

const routes=require("./routes/routes");
app.use("/",routes);

app.listen(3000,()=>{
  console.log("Server running on port 3000");
})