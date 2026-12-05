
let taskForm = document.getElementById("taskForm");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
let taskCount = document.getElementById("taskCount");

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let task = taskInput.value.trim();

    if (task === "") {
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = task;
    span.className = "task-text";

    span.addEventListener("click", function() {
        li.classList.toggle("completed");
        updateCount();
    });

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function() {
        li.remove();
        updateCount();
    });

    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

    taskInput.value = "";

    updateCount();
});

function updateCount() {

    let total = taskList.children.length;

    let completed = taskList.querySelectorAll(".completed").length;

    taskCount.textContent =
        "Total Tasks: " + total +
        " | Completed: " + completed;
}
