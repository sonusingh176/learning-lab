const express= require('express');
const app= express();
var morgan = require('morgan')

const PORT= 3003;

app.use(morgan('dev'))


app.get('/',(req,res)=>{
    res.send(`
        <html>
        <head>
            <title>Home</title>
        </head>
        <body>
            <h1>Hello Page!</h1>
            <p>This is home page.</p>
        </body>
        </html>
        `)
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

