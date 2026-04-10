var container=document.querySelector(".container")
var btn=document.querySelector("#btn")
var task=document.querySelector("#task")
var tasklist=document.querySelector("#task-list")
/*btn.addEventListener('click',()=>{
    let ele=document.createElement("li")
    tasklist.appendChild(ele)
    ele.addEventListener('click',()=>{
        tasklist.classList.toggle("completed")
    })
})
    */

btn.addEventListener('click',()=>{
    let temp=task.value 
    if(temp){
            let ele=document.createElement("li")
            ele.innerHTML=temp
            tasklist.appendChild(ele)
            ele.addEventListener('click',()=>{
                ele.classList.toggle("completed")}
            )
       }
     else{
          ele.addEventListener('click',()=>{
                ele.classList.toggle("completed")})
         
     } 
      task.value=" "
    })
    
