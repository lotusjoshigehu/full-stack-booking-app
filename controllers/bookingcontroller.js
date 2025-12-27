const users=require("../models/bookingmodels")

const addentries= async (req,res)=>
{
    try{
    const {name,phone,email}=req.body
    const Users= await users.create({
        name:name,
        phone:phone,
        email:email
    }) 
    res.status(200).send("user added sucessfully")
    }
    catch (error)
    {
        console.log(error.message)
        res.status(500).send({
            message:"user not found",
            error:error.message
        })
    }

}

const updatentries= async(req,res)=>
{
    try {
    const {email}=req.params
    const {name,phone}=req.body
    const upduser=await users.findByPk(email)
    if(!upduser)
    {
        return res.status(404).send("user not found")
    }
    upduser.name=name
    upduser.phone=phone 
    await upduser.save()
    res.status(200).send("user updated")
    } catch (error) {
        res.status(500).send("unable to update the user")
    }


}

const deleteentries=async(req,res)=>
{
    try {
        const {email}=req.params
        const deleteuser= await users.destroy({
            where:{
                email
            }
        })
        if(!deleteuser)
        {
            return res.status(404).send("user not  found")
        }
        res.status(200).send("user got deleted") 
    } catch (error) {
        res.status(500).send("enable to delte the user")
        
    }
}

module.exports=
{
    addentries,
    updatentries,
    deleteentries 
}