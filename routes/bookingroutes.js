const express=require("express")
const router=express.Router()
const useroutes=require("../controllers/bookingcontroller")

router.post("/users",useroutes.addentries)
router.delete("/dusers/:email",useroutes.deleteentries)
router.put("/updusers/:email",useroutes.updatentries)
module.exports=router
