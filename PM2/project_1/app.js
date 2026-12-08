const express= require('express');
const app= express();
var morgan = require('morgan')
const PORT= 3002;

app.use(morgan('dev'))


app.get('/',(req,res)=>{
    res.status(200).json({
        'hello':"this is home"
    })
})

app.get("/user-details",(req,res)=>{
    const result={
        name:"sonu",
        age:30,
        city:"Indore"
    }
    res.status(200).json(result);
})

app.listen(PORT,()=>{
    console.log(`App is running on PORT :${PORT}`);
});

