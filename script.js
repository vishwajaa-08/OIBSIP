let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function addTask(){

let input=document.getElementById("taskInput");
let text=input.value.trim();

if(text==="") return;

tasks.push({
text:text,
date:new Date().toLocaleDateString(),
completedDate:null,
done:false
});

input.value="";

save();
render();
}

function render(){

let pending=document.getElementById("pending");
let completed=document.getElementById("completed");

pending.innerHTML="";
completed.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

let info=document.createElement("div");
info.className="task-info";

info.innerHTML = `
${task.text}
<small>Added: ${task.date}</small>
${task.done ? `<small>Completed: ${task.completedDate}</small>` : ""}
`;

if(task.done) info.classList.add("completed");

let actions=document.createElement("div");
actions.className="actions";

if(!task.done){

let complete=document.createElement("button");
complete.textContent="✔";
complete.className="complete";
complete.onclick=()=>completeTask(index);

actions.appendChild(complete);

}

let edit=document.createElement("button");
edit.textContent="Edit";
edit.className="edit";
edit.onclick=()=>editTask(index);

let del=document.createElement("button");
del.textContent="Delete";
del.className="delete";
del.onclick=()=>deleteTask(index);

actions.appendChild(edit);
actions.appendChild(del);

li.appendChild(info);
li.appendChild(actions);

if(task.done)
completed.appendChild(li);
else
pending.appendChild(li);

});
}

function completeTask(i){

tasks[i].done=true;
tasks[i].completedDate=new Date().toLocaleDateString();

save();
render();
}

function deleteTask(i){
tasks.splice(i,1);
save();
render();
}

function editTask(i){

let newText=prompt("Edit task",tasks[i].text);

if(newText){
tasks[i].text=newText;
save();
render();
}

}

render();