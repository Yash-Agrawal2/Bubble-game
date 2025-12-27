var timer = 60;
var score= 0 ;
var hitrn = 0 ;

function increasescore(){
    score = score+10;
    document.querySelector(".scoreVal").textContent=score;
}

function getHitnumber(){
    hitrn=Math.floor(Math.random()*10);
    document.querySelector(".hitVal").textContent=hitrn;
}

function starttimer(){
    var timeInt = setInterval(function(){
        if(timer>0){
            timer--;
            document.querySelector(".timerVal").textContent=timer;
        }
        else{
            clearInterval(timeInt);
            document.querySelector("#pbtm").innerHTML=`<h3> Game Over </h3>`;
        }

    },1000);
}

function makebubble(){
    var clutter ="";
for (i=1;i<=168;i++){
    let rn= Math.floor(Math.random()*10);
    clutter += `<div class="bubble">${rn}</div>`;
}
document.querySelector("#pbtm").innerHTML = clutter;
}

document.querySelector("#pbtm").addEventListener("click",function(dets){
    var clickednum = Number(dets.target.textContent);
    if(clickednum === hitrn){
        increasescore();
        makebubble();
        getHitnumber();
    }

});
getHitnumber();
starttimer();
makebubble();
