
document.getElementById("year").textContent = new Date().getFullYear();

let tasks = [];


const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const taskPriority = document.getElementById("taskPriority");
const taskCategory = document.getElementById("taskCategory");
const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTaskBtn");
const removeLastBtn = document.getElementById("removeLastBtn");


addTaskBtn.addEventListener("click", function () {
    const title = taskTitle.value.trim();
    const desc = taskDescription.value.trim();
    const priority = taskPriority.value;
    const category = taskCategory.value.trim();

 


    const newTask = {
        title: title,
        description: desc,
        priority: priority,
        category: category
    };

    tasks.push(newTask);
    showTasks();

    
    taskTitle.value = "";
    taskDescription.value = "";
    taskCategory.value = "";
});


removeLastBtn.addEventListener("click", function () {
    tasks.pop();
    showTasks();
});


function showTasks() {
    taskList.innerHTML = ""; 

    tasks.forEach(function (task, index) {
        const item = document.createElement("div");
        item.className = "task-item";

        item.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <p><strong>Priority:</strong> ${task.priority}</p>
            <p><strong>Category:</strong> ${task.category}</p>
        `;

        taskList.appendChild(item);
    });
}
