document.addEventListener('DOMContentLoaded', () => { 

const taskenter=document.getElementById('taskenter');
const addtask=document.getElementById('addtask');
const tasklist=document.getElementById('tasklist');

let edittodo=null;

const addtodo = () =>{
    const inputtext =taskenter.value.trim();
    if(inputtext.length<=0){
        alert('Please enter a task')
        return
    }
    
    else{
        //CREATION OF LIST ITEMS (Li)
    const li=document.createElement("li");
    const p=document.createElement("p")
    p.innerHTML=inputtext;
    li.appendChild(p);

    //ADDING Li TO LIST
    tasklist.appendChild(li);
    taskenter.value="";

    //ADDING EDIT BUTTON
    const editbtn=document.createElement('button');
    editbtn.innerText="Edit";
    li.appendChild(editbtn);
    editbtn.classList.add("editbtn");

    //ADDING REMOVE BUTTON
    const delbtn=document.createElement('button');
    delbtn.innerText="Remove";
    li.appendChild(delbtn);
    delbtn.classList.add("delbtn");
    
    //COMPLETED TASK
    p.addEventListener('click', ()=>{
    p.classList.toggle('completed')

})

   
    }
}

const updatetodo = (e) =>{
     const li = e.target.parentElement;

     //PERFORMING DELETION
    if(e.target.innerHTML==="Remove"){
        tasklist.removeChild(li)
    }

    //PERFORMING EDITING
     if (e.target.innerText === "Edit") {
            taskenter.value = li.querySelector('p').innerText;
            taskenter.focus();
            addtask.value = "Edit";
            edittodo = li;  //store the li being edited
        }
    
}


addtask.addEventListener('click', (e) =>{
    e.preventDefault();
     const inputtext = taskenter.value.trim();

        //If in Edit mode,update existing task instead of adding new
        if (addtask.value === "Edit" && edittodo) {
            edittodo.querySelector('p').innerText = inputtext;
            addtask.value = "Add";
            taskenter.value = "";
            edittodo = null;
        } 
        else {
           addtodo();
        }
});

tasklist.addEventListener('click', (e) => {
        updatetodo(e);
});
})