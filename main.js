let  count =document.querySelector(".count");
let stop =document.getElementById("stop");
let start =document.getElementById("start");
let counter;
let countup;
start.addEventListener("click",()=>{
    counter=0;
    clearInterval(countup);
    countup=setInterval(() => {
        counter++;
        count.textContent = counter;
    },1000);
    if(counter>= 1000){
        clearInterval(countup);
    }
});

stop.addEventListener("click",()=>{
    clearInterval(countup);
    if(document.body.classList.contains("light")){
        document.body.classList.replace("light", "dark");
    }else{
        document.body.classList.replace("dark", "light");
    }

});
