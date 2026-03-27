const taskList = document.querySelector('#task-list');

const input = document.querySelector("#task-input");
const addBtn = document.querySelector("#add-btn");

// Adding in Dom-->
addBtn.addEventListener("click", (e) => {
    if(input.value === ""){  // If Task is Emty
        alert("Cant Add Empty Task!");
        return;
    }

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

    const deleteImg = document.createElement("img");
    deleteImg.classList.add("delete-btn");
    deleteImg.src = "../graphics/delete-svgrepo-com.svg"
    

    taskLeft.append(checkBox);
    taskLeft.append(taskText);

    taskContainer.append(taskLeft);
    taskContainer.append(deleteImg);

    taskList.append(taskContainer);
    saveTask();
})

// Remove-->
taskList.addEventListener("click", (e) => {
    if(e.target.classList.contains("delete-btn")){
        const taskContainer = e.target.parentElement;
        taskContainer.remove();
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
})

function saveTask(){
    localStorage.setItem("tasks", taskList.innerHTML);
}

function showTask(){
    taskList.innerHTML = localStorage.getItem("tasks");
}
showTask();