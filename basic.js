let boxes=document.querySelectorAll('.box');
let resetButton=document.getElementById('reset_btn');
let newtg=document.getElementById('Container');
let newh2=document.createElement('h2');
let start_btn=document.querySelector('.start');
let turn0=true;
const winpattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]



boxes.forEach((box)=>{
    
    box.addEventListener('click',()=>{
     if(turn0){
       box.innerText='X';
        turn0=false;
     }
     else{
        box.innerText='O';
        turn0=true;
     }
     box.disabled=true;
     checkWinner();
    });

})
enabled=()=>{
    boxes.forEach((box)=>{
        box.disabled=false;
    })
}

function reset_btn(){
    turn0=true;
    boxes.forEach((box)=>{
        box.innerText="";
    })
    newh2.style.display="none";
    enabled();

}
   
 
disabled=()=>{
    boxes.forEach((box)=>{
        box.disabled=true;
    })
}


function checkWinner(){
  let is_winner;
  for(let pattern  of winpattern){
   let pos1=boxes[pattern[0]].innerText;
   let pos2=boxes[pattern[1]].innerText;
   let pos3=boxes[pattern[2]].innerText;
   
   if(pos1!="" && pos2!="" && pos3!="") {
    if(pos1==pos2 && pos2==pos3){
        is_winner=true;
        newh2.innerText=`🎉 Congratulations! 🎉The Winner is: ${pos1} 🏆`;
        newh2.setAttribute("class", "winner");
         newh2.style.display = "block";
        newtg.after(newh2);
        disabled();
        
    }

   }
   
}  
let is_draw=true;
boxes.forEach((box)=>{
    if(box.innerText==""){
        is_draw=false;
    }
})
 if(is_draw &&!is_winner){
    newh2.innerText="It's a Draw! 🤝";
    newh2.setAttribute("class", "winner");
    newh2.style.display = "block";
    newtg.after(newh2);

 }
   resetButton.addEventListener('click',reset_btn);
   start_btn.addEventListener('click' ,reset_btn);
   
}
