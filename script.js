const taskList = document.querySelector('#task-list');

const input = document.querySelector("#task-input");
const addBtn = document.querySelector("#add-btn");
let currentEditTask = null;

// Adding in Dom-->
addBtn.addEventListener("click", (e) => {
    if(input.value.trim() === ""){  // If Task is Emty
        alert("Cant Add Empty Task!");
        return;
    }

    if(currentEditTask){
        currentEditTask.textContent = input.value;
        currentEditTask = null;
        input.value = "";
        saveTask();
        return;
    }
    console.log(input.value);

    const taskContainer = document.createElement("div");
    taskContainer.classList.add("task-container");

    const taskLeft = document.createElement("div");
    taskLeft.classList.add("task-left");

    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    const taskText = document.createElement("li");
    taskText.innerText = input.value;
    input.value = "";
    console.dir(input);

    const editImg = document.createElement("img");
    editImg.classList.add("edit-btn");
    editImg.src = "./graphics/edit.svg";

    const deleteImg = document.createElement("img");
    deleteImg.classList.add("delete-btn");
    deleteImg.src = "./graphics/delete-svgrepo-com.svg"

    const taskRight = document.createElement("div");
    taskRight.classList.add("task-left", "w-fit");
    taskRight.append(editImg, deleteImg);
    

    taskLeft.append(checkBox);
    taskLeft.append(taskText);

    taskContainer.append(taskLeft);
    taskContainer.append(taskRight);

    taskList.append(taskContainer);
    saveTask();
})

// Remove-->
taskList.addEventListener("click", (e) => {
    if(e.target.classList.contains("delete-btn")){
        const grandParent = e.target.parentElement.parentElement;
        grandParent.remove();
        saveTask();
    }
    else if(e.target.tagName === "INPUT"){
        if(e.target.checked){
            e.target.setAttribute("checked", "true");
        }
        else{
            e.target.removeAttribute("checked");
        }
        saveTask();
    }
    else if(e.target.classList.contains("edit-btn")){
        const taskContainer = e.target.parentElement.parentElement;
        const taskText = taskContainer.querySelector("li");

        input.value = taskText.innerText; // put text in input
        currentEditTask = taskText; // store reference
    }
})

function saveTask(){
    localStorage.setItem("tasks", taskList.innerHTML);
}

function showTask(){
    const savedData = localStorage.getItem("tasks");
    if (savedData) {
        taskList.innerHTML = savedData;
    }
}
showTask();
