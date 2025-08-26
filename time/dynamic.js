let hrs=document.getElementById("hrs");
let mins=document.getElementById("mins");
let secs=document.getElementById("secs");

setInterval(() => {
    let currentTime = new Date();

    hrs.innerHTML=(currentTime.getHours()<10?"0":"") + currentTime.getHours();
    mins.innerHTML=(currentTime.getMinutes()<10?"0":"") + currentTime.getMinutes();
    secs.innerHTML=(currentTime.getSeconds()<10?"0":"") + currentTime.getSeconds();
}, 1000);

const toggle=document.getElementById("toggle");
const body=document.body;
toggle.addEventListener('click',()=>{
    body.classList.toggle('light-theme')
    if (body.classList.contains('light-theme')) {
        toggle.innerHTML = 'LIGHT';
    } else {
        toggle.innerHTML = 'DARK';
    }
});