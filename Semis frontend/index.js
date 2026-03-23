//const { response } = require("express");

const content=document.querySelector("#content");
const submit=document.querySelector("#add");
const update=document.querySelector("#update");


//POST API
submit.addEventListener('click',(e)=>{
    e.preventDefault();
    let first_name=document.querySelector("#fname").value;
    let middle_name=document.querySelector("#mname").value;
    let last_name=document.querySelector("#lname").value;
    let email=document.querySelector("#email").value;
    let contact_number=document.querySelector("#contact_number").value;
    let formData={first_name,middle_name,last_name,email,contact_number};

    fetch("http://localhost:7000/api/users",{
        method:'POST',
        body: JSON.stringify(formData),
        headers:{

            "Content-Type":"application/json",
        },
        mode: 'cors'
    }).then(response => {
        if(response.ok) {
            alert("User Added Successfully");
            location.reload();
        } else {
            alert("Error adding user");
        }
    }).catch((error)=>{
        console.log(error);
        alert("Error: " + error.message);
    })
});


window.addEventListener('load', ()=>{
    getUsers();
})

function getUsers(){
    let html=""
    //FETCH API
    fetch('http://localhost:7000/api/users',{mode:'cors'})
    .then(response=>{
        console.log(response);
        return response.json();
    })
    .then(data=>{
        console.log(data);
        data.forEach(element=>{
            html+=`<li>${element.first_name} ${element.middle_name} ${element.last_name} - ${element.email} - ${element.contact_number} 
            
            <a href="javascript:void(0)" onClick="deleteMember(${element.id})">Delete</a>
            
            <a href="javascript:void(0)" onClick="updateMember(${element.id})">Update</a></li>`;

            

        })

        content.innerHTML=html;
    })
    .catch(error=>{
        console.log(error);
    })
}


//DELETE
function deleteMember(id){

let text;
if (confirm("Are you sure you want to delete this user?") ==true) {
    fetch(`http://localhost:7000/api/users/${id}`,{
        method:'DELETE',
        headers:{
            "Content-Type":"application/json",
        },
        mode: 'cors'
    }).then(response=> {
        if(response.ok) {
            alert("User Deleted Successfully");
            location.reload();
        } else {
            alert("Error deleting user");
        }
        return response.text();
    })
    .then(response=>console.log(response))
    .catch(error=>{
        console.log(error);
        alert("Error: " + error.message);
    })
}
     else{ text ="You canceled!";}
}

//search
function updateMember(id){
    fetch(`http://localhost:7000/api/users/${id}`)
    .then(response=> response.json())
    .then(data=>{
        document.querySelector("#fname").value=data[0].first_name;
        document.querySelector("#mname").value=data[0].middle_name;
        document.querySelector("#lname").value=data[0].last_name;
         document.querySelector("#email").value=data[0].email;
        document.querySelector("#contact_number").value=data[0].contact_number;
        document.querySelector("#ID").value=data[0].id;

    }).catch(error=>{
        console.log(error);
    })

}
//PUT
update.addEventListener('click',(e)=>{
    e.preventDefault();
    let first_name=document.querySelector("#fname").value;
    let middle_name=document.querySelector("#mname").value;
    let last_name=document.querySelector("#lname").value;
    let email=document.querySelector("#email").value;
    let contact_number=document.querySelector("#contact_number").value;


    let id=document.querySelector("#ID").value;

    let formData={first_name,middle_name,last_name,email,contact_number};
    fetch(`http://localhost:7000/api/users/${id}`,{
        method:'PUT',
        body: JSON.stringify(formData),
        headers:{
            "Content-Type":"application/json",
        },
        mode: 'cors'
    }).then(response => {
        if(response.ok) {
            alert("User Updated Successfully");
            location.reload();
        } else {
            alert("Error updating user");
        }
    }).catch((error)=>{
        console.log(error);
        alert("Error: " + error.message);
    })
})

