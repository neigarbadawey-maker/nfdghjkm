function addTask(){
let input = document.getElementById("taskInput");
let text = input.value;
// check if empty
// if(text.trim() === ""){ alert("please write something first");return;}
// create list item
let item = document.createElement("li");
// task container
let box = document.createElement("details");
// task title
let title = document.createElement("summary");
title.innerText = text;
// progress section
let progressText = document.createElement("p");
progressText.innerText = "progress:";
let bar = document.createElement("progress");
bar.max = 100;
bar.value = 0;
progressText.appendChild(bar);
// meter section
let meterText = document.createElement("p");
meterText.innerText = "completion:";
let meter = document.createElement("meter");
meter.min = 0;
meter.max = 100;
meter.value = 0;
meterText.appendChild(meter);
// note
let note = document.createElement("p");
note.innerHTML = "note: <mark>important</mark>";
// button to increase progress
let btn = document.createElement("button");
btn.innerText = "increase";
btn.onclick = function(){
bar.value = bar.value + 10;
meter.value = meter.value + 10;
if(bar.value > 100){
bar.value = 100;}
if(meter.value > 100){
meter.value = 100;}};
// assemble elements
box.appendChild(title);
box.appendChild(progressText);
box.appendChild(meterText);
box.appendChild(note);
box.appendChild(btn);
item.appendChild(box);
document.getElementById("list").appendChild(item);
// clear input
input.value = "";}