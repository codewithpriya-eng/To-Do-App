function addTask() {
    let taskText = document.getElementById("task").value;
    if (taskText === "") return;   // Stop if input is empty

    let li = document.createElement("li");
    li.innerHTML = taskText + " <button onclick='this.parentElement.remove()'>Delete</button>";

    li.onclick = function () {
        li.classList.toggle("completed");
    };

    document.getElementById("task-list").appendChild(li);
    document.getElementById("task").value = ""; 
}