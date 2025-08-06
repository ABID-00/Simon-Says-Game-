

let box= document.querySelectorAll(".box");

let gameSeq = [];
let userSeq = [];


let started= false;
let level = 0;
let highscore=0;

let color=["red","green","blue","orange"]


document.addEventListener("keypress",()=>{
    if(started==false){
        started= true;
        levelup();
    } 
});
function btnFlash(btn){
    
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },200);
}

let allbtns= document.querySelectorAll(".box");
for (btn of allbtns){
    btn.addEventListener("click",btnpress);
}


function levelup(){
    level++;
    userSeq=[];
    if(highscore<level){
        highscore=level;
    }
    let h3= document.querySelector("h3");
    h3.innerText=`level ${level}`;

    let num= randonBox();
    let col= color[num];
    gameSeq.push(col);
    let btn= document.querySelector(`.${col}`);
    setTimeout(()=>{
        btnFlash(btn);
    },1000);
};

function check(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            levelup();
        }
    }else{
        let h3= document.querySelector("h3");

        h3.innerText=`Game over! your score is ${level} `
        let p= document.querySelector("p");
        p.innerText=`highscore: ${highscore}`;
        started=false;
        level=0;
        gameSeq=[];

    }
}

function btnpress(){
    let btn=this;
    btnFlash(btn);
    
    let usercolor= btn.getAttribute("id");
    userSeq.push(usercolor);

    check(userSeq.length-1);

}



function randonBox(){
    let random=Math.floor(Math.random() * 4);
    return random;
}




