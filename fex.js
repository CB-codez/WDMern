var ex=require("express");
var app=ex();
app.get("/",function(req,res)
{
    let id=req.params.id;
    res.send("welcome to expressm js"+id);
})
app.post("/admin",function(req,res)
{
    
    res.send("welcome to expressm js"+id);
})
app.put("/admin/:id",function(req,res)
{
    const id=req.params.id;
    res.send("elcome to admin page");
})
app.delete("/delete",function(req,res) {
    res.send("data deleted");
})
app.listen(4000);
console.log("server is running");
