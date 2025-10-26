const inputBox = document.getElementById("input-box");
const listRow = document.getElementById("list");

function addTask(){
    if(inputBox.value === '') {
        alert("You must write something!");
    }
    else{
       let li = document.createElement("li");
       li.innerHTML = inputBox.value;
       listRow.appendChild(li); 
       let span = document.createElement("span")
       span.innerHTML = "\u00d7"
       li.appendChild(span)
    }
    inputBox.value = "";
    saveData();
}

listRow.addEventListener("click", function(e){
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if(e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false);


function saveData(){
    localStorage.setItem("data", listRow.innerHTML);
}

function showTask(){
    listRow.innerHTML = localStorage.getItem("data")
}
showTask();