const loggedInUser = localStorage.getItem("loggedInUser");
if(!loggedInUser){
    window.location.href = "login.html";
}

let tasks = JSON.parse(localStorage.getItem(`tasks_${loggedInUser}`)) || [];

const saveTasks = ()=>{
    localStorage.setItem(`tasks_${loggedInUser}`, JSON.stringify(tasks));
};

const blastConfetti = ()=>{
    confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 }
    });
};

const updateUI = ()=>{
    const list = document.querySelector(".task-list");
    list.innerHTML = "";

    tasks.forEach((task,index)=>{
        list.innerHTML += `
        <li class="taskItem">
            <div class="task ${task.completed ? 'completed':''}">
                <input type="checkbox"
                    ${task.completed ? 'checked':''}
                    onclick="toggleTask(${index})">
                <p>${task.text}</p>
            </div>
            <img src="bin.png" onclick="deleteTask(${index})">
        </li>`;
    });

    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;

    document.getElementById("numbers").innerText = `${completed} / ${total}`;
    document.getElementById("progress").style.width =
        total ? (completed / total) * 100 + "%" : "0%";

    //  CONFETTI CONDITION
    if(total > 0 && completed === total){
        blastConfetti();
    }

    saveTasks();
};

const toggleTask = (index)=>{
    tasks[index].completed = !tasks[index].completed;
    updateUI();
};

const deleteTask = (index)=>{
    tasks.splice(index,1);
    updateUI();
};

document.getElementById("taskForm").addEventListener("submit", e=>{
    e.preventDefault();
    const input = document.getElementById("taskInput");

    if(input.value.trim()){
        tasks.push({ text: input.value, completed: false });
        input.value = "";
        updateUI();
    }
});

document.getElementById("logoutBtn").onclick = ()=>{
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
};

updateUI();
