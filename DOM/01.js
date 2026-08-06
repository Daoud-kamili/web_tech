const button= document.getElementById("btn");

button.addEventListener("click",function(){
const username=document.getElementById("username").value;
const message=document.getElementById("msg");

if(username ==="")
{
    message.textContent="please enter your username";
    message.style.color= "red";
}

else{
    message.textContent=`welcome ${username}!`;
    message.style.color="blue";
    
}


})


