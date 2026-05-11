let button = document.querySelector(".input-box button");
let parentdiv1 = document.querySelector(".task-contain");
let taskInput = document.querySelector(".input-box input");
let ClearTask = document.querySelector(".clearAll");
let btnAll = document.querySelector("#All");
let btnPending = document.querySelector("#Pending");
let btnCompleted = document.querySelector("#Completed");

button.addEventListener("click", (e) => {
  e.preventDefault();
  // Update Edit Task
  if (button.innerText === "Save Task") {
    let updateValue = document.querySelector(".pra");
    updateValue.innerText = taskInput.value;
    console.log(updateValue.innerText);
    taskInput.value = "";

    button.innerText = "Add Task ";
  } else {
    // Create Element
    let val = taskInput.value.trim();
    if (val !== "") {
      let div1 = document.createElement("div");
      let div2 = document.createElement("div");
      let div3 = document.createElement("div");
      let editIcon = document.createElement("img");
      let deleteIcon = document.createElement("img");
      let input = document.createElement("input");
      let pra = document.createElement("p");
      let span = document.createElement("span");

      input.type = "checkbox";
      deleteIcon.src = "icons/delete1.png";
      editIcon.src = "icons/edit.png";
      pra.innerText = taskInput.value;
      taskInput.value = "";
      span.innerText = "Pending";

      div1.classList.add("task-list");
      pra.classList.add("pra");
      div2.classList.add("task-details");
      div3.classList.add("edit-delete");

      div2.append(input, pra, span);
      div3.append(editIcon, deleteIcon);
      div1.append(div2, div3);
      parentdiv1.append(div1);

      deleteIcon.style.cursor = "pointer";

      // Show The All
      btnAll.addEventListener("click", () => {
        document.querySelectorAll(".task-list").forEach((Alltask) => {
          Alltask.style.display = "flex";
        });
      });

      // Show The Pending Task
      btnPending.addEventListener("click", () => {
        document.querySelectorAll(".task-list").forEach((Alltask) => {
          let span = Alltask.querySelector(".task-details span");
          if (span.innerText === "Pending") {
            Alltask.style.display = "flex";
          } else {
            Alltask.style.display = "none";
          }
        });
      });

      // Show The Completed
      btnCompleted.addEventListener("click", () => {
        document.querySelectorAll(".task-list").forEach((Alltask) => {
          let span = Alltask.querySelector(".task-details span");
          if (span.innerText === "Completed") {
            Alltask.style.display = "flex";
          } else {
            Alltask.style.display = "none";
          }
        });
      });

      // Clear All Task
      ClearTask.addEventListener("click", () => {
        document.querySelectorAll(".task-list").forEach((task) => {
          task.remove();
        });
      });

      editIcon.addEventListener("click", (e) => {
        taskInput.value = val;
        //  console.log(val);
        button.innerText = "Save Task";
      });

      // Delete one by one
      deleteIcon.addEventListener("click", () => {
        div1.remove();
      });

      // click Check Box show Completed Task And Pending Task

      // let clickOn = true;
      input.addEventListener("click", () => {
        // console.log(input.checked);
        if (input.checked) {
          pra.style.textDecoration = " line-through";
          // clickOn = false;
          // console.log(clickOn);
          span.innerText = "Completed";
          span.style.backgroundColor = "rgb(230, 242, 230)";
          span.style.color = " green";
        } else {
          pra.style.textDecoration = " none";
          // clickOn = true;
          span.innerText = "Pending";
          span.style.backgroundColor = "rgb(225, 234, 244)";
          span.style.color = " rgb(6, 73, 145)";
        }
      });
    } else {
      alert("please enter again");
      taskInput.value = "";
    }
  }
});
