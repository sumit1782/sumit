function celebrate(){

confetti();

}

/* Confetti */

function confetti(){

for(let i=0;i<100;i++){

let conf=document.createElement("div");
conf.className="confetti";

conf.style.left=Math.random()*100+"vw";
conf.style.backgroundColor=
"hsl("+Math.random()*360+",100%,50%)";

document.body.appendChild(conf);

setTimeout(()=>conf.remove(),4000);

}

}

/* Countdown Timer */

var countDownDate = new Date("March 11, 2026 17:00:00").getTime();

var x = setInterval(function(){

var now = new Date().getTime();
var distance = countDownDate - now;

var days = Math.floor(distance/(1000*60*60*24));
var hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));
var minutes = Math.floor((distance%(1000*60*60))/(1000*60));
var seconds = Math.floor((distance%(1000*60))/1000);

document.getElementById("countdown").innerHTML =
"⏳ "+days+"d "+hours+"h "+minutes+"m "+seconds+"s";

},1000);
