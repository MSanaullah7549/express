const express=require('express')
const app=express()
app.get('/',function(req,res)
{
   // console.log(req)
   res.send('<h1>Md Sanaullah</h1>')
   
})
app.get('/contect',function(req,res)
{
   // console.log(req)
   res.send('Contect: contect me at smd32046@gmail.com')
   
})
app.get('/about',function(req,res)
{
   // console.log(req)
   res.send('My name is Md Sanaullah. and I love coding')
   
})
app.get('/hobbies',function(req,res)
{
   // console.log(req)
   res.send('<ul><li>playing cricket</li><li>listening music</li><li>watching movies</li></ul>')
   
})
app.listen(3000,function()
{
    console.log('server started at port 3000')
})

