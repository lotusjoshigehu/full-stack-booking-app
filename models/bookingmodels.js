const  bookingsequelize=require("../connection/bookingconnection")
const {Sequelize,DataTypes}=require("sequelize")

const users= bookingsequelize.define("users",
    {
      name:
      {
        type:DataTypes.STRING,
        allowNull:false
      },
      phone:
      {
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
      },
      email:
      {
        primaryKey:true,
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
      }
}
)

module.exports=users