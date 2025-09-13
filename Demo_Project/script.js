function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  clearMessages();
}

function clearMessages() {
  document.querySelectorAll('.error, .success').forEach(el => el.innerText = "");
}

// REGISTER
function register() {
  let name = document.getElementById("regName").value.trim();
  let email = document.getElementById("regEmail").value.trim();
  let password = document.getElementById("regPassword").value.trim();

  let error = document.getElementById("registerError");
  let success = document.getElementById("registerSuccess");

  error.innerText = "";
  success.innerText = "";

  if (!name || !email || !password) {
    error.innerText = "All fields are required!";
    return;
  }
  if (!email.includes("@")) {
    error.innerText = "Email must include @";
    return;
  }
  if (password.length < 3) {
    error.innerText = "Password must be at least 3 characters";
    return;
  }

  localStorage.setItem("user", JSON.stringify({ name, email, password }));
  success.innerText = "Registration successful! Redirecting to login...";

  // Auto redirect after 1 second
  setTimeout(() => {
    showPage("loginPage");
    document.getElementById("registerSuccess").innerText = "";
  }, 1000);

  document.getElementById("regName").value = "";
  document.getElementById("regEmail").value = "";
  document.getElementById("regPassword").value = "";
}

// LOGIN
function login() {
  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value.trim();

  let error = document.getElementById("loginError");
  let success = document.getElementById("loginSuccess");

  error.innerText = "";
  success.innerText = "";

  let user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    error.innerText = "No user found! Please sign up first.";
    return;
  }

  if (email === user.email && password === user.password) {
    success.innerText = "Login successful!";
    document.getElementById("welcomeUser").innerText = "Welcome, " + user.name;
    loadTasks();
    showPage("taskPage");
  } else {
    error.innerText = "Invalid email or password";
  }
}

// TASK FUNCTIONS (same as before)
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  renderTasks(tasks);
}

function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();
  if (!text) return;

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));

  input.value = "";
  renderTasks(tasks);
}

function toggleTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks(tasks);
}

function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks(tasks);
}

function renderTasks(tasks) {
  let list = document.getElementById("taskList");
  let status = document.getElementById("taskStatus");
  list.innerHTML = "";

  tasks.forEach((task, i) => {
    let li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    let span = document.createElement("span");
    span.innerText = task.text;

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.onchange = () => toggleTask(i);

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.className = "delete-btn";
    delBtn.onclick = () => deleteTask(i);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);
  });

  let remaining = tasks.filter(t => !t.completed).length;
  status.innerText = `${remaining} Task(s) Remaining`;
}

// LOGOUT
function logout() {
  showPage("loginPage");
  document.getElementById("loginEmail").value = "";
  document.getElementById("loginPassword").value = "";
}
