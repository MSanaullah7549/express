const express=require('express')
const bodyparser=require('body-parser')
const app=express()

app.use(bodyparser.urlencoded({extended:true}))
app.get('/',function(req,res)
{
    res.sendFile(__dirname + "/index.html")
})

app.post('/',function(req,res){
    var we=parseFloat(req.body.weight)
    var he=parseFloat(req.body.height)
    var bmi = we / (he * he)
    res.send('Your BMI : ' + bmi)
})
app.listen(3000, function()
{
    console.log('Server running at port:3000');
})