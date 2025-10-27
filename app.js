let task = document.querySelector('#task');
let app = document.querySelector('list');
let btn = document.querySelector('button');
let form =document.querySelector('form');
form.addEventListener('submit', function(e) {
    e.preventDefault();
let val = task.value;
let newTask=document.createElement('li');
newTask.innerText=val;
console.log(val);
let ele = document.querySelector('#tasks');
ele.appendChild(newTask);
});


