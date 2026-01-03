let bgMusic = new Audio("bgsound.mp3");
let ting = new Audio("ting.wav");
let winimage=document.getElementsByClassName("Winningimage");
console.log('Common lets play TicTacToe');
let turn = "X";
let isgameover = false;
let img = document.getElementById('Winningimage');
let i=1;
function PlayBg(){
    
    bgMusic.play();
}
PlayBg();

const changeTurn=()=>{
    return turn ==="X"?"0":"X";
}

const checkWin = ()=>{
    let boxtexts = document.getElementsByClassName('boxtext');
    let wins=[
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ]
wins.forEach((e) =>{
    if((boxtexts[e[0]].innerText === boxtexts[e[1]].innerText) && (boxtexts[e[2]].innerText === boxtexts[e[1]].innerText) &&(boxtexts[e[0]].innerText === boxtexts[e[1]].innerText) &&(boxtexts[e[0]].innerText !== ''))
    {
    document.getElementById('StatusInfo').innerText = boxtexts[e[0]].innerText +' Won';
    isgameover=true;
    img.style.opacity = 1;
    }
    if(!isgameover  && i>9 ){
     img.src = 'tie.gif';
     document.getElementById('StatusInfo').style.opacity = 0;
     img.style.opacity = 1;
     document.getElementById("tie").innerText="It's a Tie!";

    }
   
});
}
let boxes = document.getElementsByClassName('box')
Array.from(boxes).forEach(element =>{
let boxtext = element.querySelector('.boxtext');
element.addEventListener('click',()=>{
    console.log('clicked')
    if(boxtext.innerText === ''){
        boxtext.innerText = turn;   
        turn = changeTurn();
        i+=1;
        ting.play();
        checkWin();
        if(!isgameover)
        {
        document.getElementById('StatusInfo').innerText= "Turn For '"+ turn +"'" ;
        }
       
    }
})
});
