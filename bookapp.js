const form=document.getElementById("regform")
const userlist=document.getElementById("userlist")
let editemail=null
form.addEventListener("submit", async (e)=>
{
    e.preventDefault()
    const userdata=
    {
        name:document.getElementById("username").value,
        phone:document.getElementById("phonenumber").value,
        email:document.getElementById("email").value,

    }


    if(editemail)
    {
    await fetch(`http://localhost:3000/updusers/${editemail}`,
            {
                method:"PUT",
                headers:
                {
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(userdata)

            })
    editemail=null        
    }  
    else
    {
      await fetch("http://localhost:3000/users",
        {
            method:"POST",
            headers:
            {
                "Content-Type":"application/json"
            },
            body:JSON.stringify(userdata)
        })
    }    

    const li=document.createElement("li")
    li.setAttribute("email",userdata.email)

    li.innerHTML=`
    <strong>Name:</strong>${userdata.name},<strong>Phone:</strong>${userdata.phone},<strong>Email:</strong>${userdata.email}
    <button id="edit">Edit</button>
    <button id="delete">Delete</button>
    `
    userlist.prepend(li)
    li.querySelector("#delete").addEventListener("click",async()=>
    {
        const useremail=li.getAttribute("email")
        await fetch(`http://localhost:3000/dusers/${useremail}`,{
            method:"DELETE"
        })
        li.remove()
    })

    li.querySelector("#edit").addEventListener("click",()=>
    {
        const useremail=li.getAttribute("email")
        document.getElementById("username").value=userdata.name
        document.getElementById("phonenumber").value=userdata.phone
        document.getElementById("email").value=userdata.email

        editemail=userdata.email
        li.remove()   
    })
    form.reset()
    
})