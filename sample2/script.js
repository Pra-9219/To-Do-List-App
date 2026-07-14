const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

// Add Button
addBtn.addEventListener("click", addTask);

// Press Enter
input.addEventListener("keydown", function(e){
    if(e.key==="Enter"){
        addTask();
    }
});

function addTask(){

    const text = input.value.trim();

    if(text === ""){
        alert("⚠️ Task cannot be empty!");
        input.focus();
        return;
    }

    tasks.push({
        text:text,
        completed:false
    });

    input.value="";

    saveTasks();
}

function displayTasks(){

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        const li=document.createElement("li");

        const span=document.createElement("span");

        span.className="task";

        if(task.completed){
            span.classList.add("completed");
        }

        span.innerHTML=(task.completed ? "✅ " : "⬜ ")+task.text;

        span.addEventListener("click",function(){

            tasks[index].completed=!tasks[index].completed;

            saveTasks();

        });

        const actions=document.createElement("div");

        actions.className="actions";

        const delBtn=document.createElement("button");

        delBtn.innerHTML="🗑️";

        delBtn.addEventListener("click",function(){

            tasks.splice(index,1);

            saveTasks();

        });

        actions.appendChild(delBtn);

        li.appendChild(span);

        li.appendChild(actions);

        taskList.appendChild(li);

    });

}

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

    displayTasks();

}