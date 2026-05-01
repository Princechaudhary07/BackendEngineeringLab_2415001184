const express=require("express");
const router=express.Router();

function isLoggedIn(req,res,next){
  if(req.session.user){
    next();
  }else{
    res.send("Login first");
  }
}

function isInstructor(req,res,next){
  if(req.session.user&&req.session.user.role==="instructor"){
    next();
  }else{
    res.send("Access denied");
  }
}

router.get("/",(req,res)=>{
  if(!req.session.user&&req.cookies.user){
    return res.send(
      `Welcome back ${req.cookies.user}`
    );
  }
  res.send("Welcome");
});

router.post("/login",(req,res)=>{
  const {username,role}=req.body;

  if(!username||!role){
    return res.send("Username and role required");
  }

  req.session.user={username,role};
  res.cookie("user",username,{maxAge:24*60*60*1000});
  res.send(`Logged in as ${username} and (${role})`);
});

router.get("/courses",isLoggedIn,(req,res)=>{
  res.send("View courses");
});

router.get("/create-course",isLoggedIn,isInstructor,(req,res)=>{
  res.send("Course creation allowed");
});

router.get("/profile",isLoggedIn,(req,res)=>{
  const {username,role}=req.session.user;
  res.send(`Username: ${username}, Role: ${role}`);
});

router.get("/logout",(req,res)=>{
  req.session.destroy(()=>{
    res.clearCookie("connect.sid"); 
    res.send("Logged out successfully");
  });
});

module.exports=router;