//Assignment6
//Part3
//Q1 is done on php mysql
const express=require("express");
const app=express();
const mysql=require("mysql2");
const port=3000;
app.listen(port,()=>{
    console.log("application is running on port",port)});
const connection=mysql.createConnection({
    host:"127.0.0.1",
    port:3306,
    database:"assignment6_part3",
    user:"root",
    password:""
});
//Q2
app.post("/addColumn",express.json(),(req,res,next)=>{
    let query=`ALTER TABLE Products ADD Category VARCHAR(200)`;
    connection.execute(query,(err,result)=>{
       if(err){
        res.status(500).json({message:err.message,sucess:false});
       }else{
         res.status(201).json({message:"Column is added successfully",success:true})
       }
    });
})
//Q3
app.delete("/deleteColumn",express.json(),(req,res,next)=>{
    let query=`ALTER TABLE Products Drop Category`;
    connection.execute(query,(err,result)=>{
        if(err){
            res.status(500).json({message:err.message,success:false});
        }else{
            res.status(201).json({message:"Column is deleted successfully",success:true});
        }
    })
})
// Q4
app.patch("/changeDataType",express.json(),(req,res,next)=>{
    let query=`ALTER TABLE suppliers MODIFY ContactNumber VARCHAR(15)`;
    connection.execute(query,(err,result)=>{
        if(err){
            res.status(500).json({message:err.message,success:false});
        }else{
            res.status(201).json({message:"ContactNumber changes its type to VARCHAR(15)",success:true});
        }
    })
})
// Q5
app.post("/addNotNull",express.json(),(req,res,next)=>{
    let query=`ALTER TABLE Products MODIFY ProductName VARCHAR(200) NOT NULL`;
    connection.execute(query,(err,result)=>{
        if(err){
            res.status(500).json({message:err.message,success:false});
        }else{
            res.status(201).json({message:"Not Null is successfully added to ProductName",success:true});
        }
    })
})
// Q6 is made in the mysql database
// Q7 is made in the mysql database
// Q8 is made in the mysql database
// Q9
app.get("/getTotalResult",express.json(),(req,res,next)=>{
    let query=`SELECT ProductID,SUM(QuantitySold)AS TotalQuantitySold FROM sales GROUP BY ProductID;`;
    connection.execute(query,(err,result)=>{
        if(err){
            res.status(500).json({message:err.message,success:false});
        }else{
            res.status(201).json({message:"Total quantity is calculated",Data:result,success:true});
        }        
    })
})
// Q10
app.get("/highProductStock",express.json(),(req,res,next)=>{
    let query=`SELECT ProductName,Max(StockQuantity) AS HighProductStock FROM products AS ProductName;`;
    connection.execute(query,(err,result)=>{
        if(err){
            res.status(500).json({message:err.message,success:false});
        }else{
            res.status(201).json({message:"High product stock is calculated",Data:result,success:true});
        }        
    })    
})
// Q11
app.get("/findSupplierName",express.json(),(req,res,next)=>{
    let query="SELECT * FROM `suppliers` WHERE SupplierName LIKE 'F%';";
    connection.execute(query,(err,result)=>{
        if(err){
            res.status(500).json({message:err.message,success:false});
        }else{
            res.status(201).json({message:"Name is Found",Data:result,success:true});
        }        
    })        
})
// Q12
app.get("/neverSold",express.json(),(req,res,next)=>{
    let query="SELECT * FROM `sales` WHERE QuantitySold=0;";
    connection.execute(query,(err,result)=>{
        if(err){
            res.status(500).json({message:err.message,success:false});
        }else{
            res.status(201).json({message:"never sold is Found",Data:result,success:true});
        }        
    })         
})
// Q13
app.get("/detailsSales",express.json(),(req,res,next)=>{
    let query="SELECT sales.*,products.ProductName FROM `sales` INNER JOIN products on sales.ProductID=products.ProductID;";
    connection.execute(query,(err,result)=>{
        if(err){
            res.status(500).json({message:err.message,success:false});
        }else{
            res.status(201).json({message:"the details of sales and products are found",Data:result,success:true});
        }        
    })   
})
// Q14 is on mysql database I write 
// CREATE USER 'store_manager'@'localhost' IDENTIFIED BY '12345';
// when i write SELECT user,host from mysql.user; it appears
// to grant permissions I write 
// GRANT SELECT,INSERT,UPDATE on assignment6_part3.* TO 'store_manager'@'localhost' WITH GRANT OPTION;
// Q15 is on mysql database I write 
// REVOKE UPDATE ON assignment6_part3.* FROM 'store_manager'@'localhost';
// Q16 is on mysql database I write
// GRANT DELETE on assignment6_part3.sales TO 'store_manager'@'localhost' WITH GRANT OPTION;