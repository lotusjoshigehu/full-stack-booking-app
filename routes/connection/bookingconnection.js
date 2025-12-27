const {Sequelize}=require("sequelize")

const bookingsequelize= new Sequelize("testdb","root","lotus",{
    host:"localhost",
    dialect:"mysql"   
});

(async ()=>{try {
    await bookingsequelize.authenticate()
} catch (error) {
    console.log(error.message)
}})()

module.exports=bookingsequelize