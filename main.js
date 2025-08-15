let dcount = document.querySelector(".dCount");
let hcount = document.querySelector(".hCount");
let mcount = document.querySelector(".mCount");
let scount = document.querySelector(".sCount");



 

setInterval(()=>{
let now = new Date();
let newyear = new Date(now.getFullYear()+1,0,1);
let diff = newyear - now;
let days = Math.floor(diff/(1000*60*60*24));
let hours = Math.floor(diff/(1000*60*60))%24;
let min = Math.floor(diff/(1000*60))%60;
let sec = Math.floor(diff/(1000)%60);

 scount.innerHTML = sec;
 dcount.innerHTML = days;
 mcount.innerHTML = min;
 hcount.innerHTML = hours;
},1000)







