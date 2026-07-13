let completedCount = 0;
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    validateLogin(username, password, goHome);
}
function validateLogin(username, password, callback) {
    if (username == "admin" && password == "12345") {
        callback();
    } else {
        alert("Invalid username or password");
    }
}
function goHome() {
    window.location.href = "home.html";
}
async function getTodos() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos"
        );
        const data = await response.json();
        displayTodos(data);
    } catch (error) {
        console.log("Error fetching tasks:", error);
    }
}
function displayTodos(data) {
    let output = "";
    for (let i = 0; i < 10; i++) {
        if (data[i].completed == true) {
            output = output +"<li class='completed-task'>" +"<input type='checkbox' checked disabled>" + data[i].title +"</li>";
        } else {
            output = output + "<li>" +"<input type='checkbox' onchange='completeTask(this)'>" +data[i].title +"</li>";
        }
    }
    document.getElementById("todoList").innerHTML = output;
}
function completeTask(checkbox) {
    if (checkbox.checked == true) {
        completedCount++;
    } else {
        completedCount--;
    }
    let myPromise = new Promise(function(resolve, reject) {
        if (completedCount == 5) {
            resolve( "Congrats. 5 Tasks have been Successfully Completed" );
        } else {
            reject("Five tasks are not completed");
        }
    });
    myPromise
        .then(function(result) {
            alert(result);
        })
        .catch(function() {
    
        });
}


