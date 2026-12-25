const express = require("express");
const app = express();
const bookRoutes = require("./routes/bookroutes");

app.use(express.json());

app.use((req,res,next)=>{
 console.log("Midddleware reached ");
 next();
})
app.use("/books",bookRoutes);

app.get("/test-error",(req,res,next)=>{
  const error = new Error("book not found ");
   error.statuscode = 404;
   next(error);
 
});

//404 middleware
 app.use((req,res)=>{
    res.status(404).json({
        message:"route not found"
    })
 })

app.use((err,req,res,next)=>{
    console.log("ERROR MIDDLEWARE REACHED");
    console.log(err.message);
    console.log(err.statusCode);

    
    res.status(err.statusCode || 500).json({
        message: err.message
    })
    console.log(err.message);
    
    
})

app.listen(3000, () => {
    console.log("server running on port 3000");

});

