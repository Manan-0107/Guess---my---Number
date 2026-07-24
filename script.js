'use strict';

/*console.log(document.querySelector('.message').textContent);
document.querySelector('.message').textContent = 'Correct Number ';

document.querySelector('.number').textContent = 13;
document.querySelector('.score').textContent = 10;
document.querySelector('.guess').value = 23;*/
document.querySelector('.message').textContent='Start guessing...';

let secret_number = Math.trunc(Math.random() * 20)+1;
let score=20;
let highscore = 0; 


document.querySelector('.check').addEventListener
('click', function(){
   const guess =  Number(document.querySelector('.guess').value);
   if(!guess){
    document.querySelector('.message').textContent = 'No Number entered';
   }
   else if(guess===secret_number){
      if(score>highscore){
         highscore=score;
         document.querySelector('.highscore').textContent = highscore;
      }
      document.querySelector('.message').textContent = 'Correct Number ';
      document.body.style.backgroundColor="green";
   }
   else if(guess!=secret_number){
      if(score>1){
      document.querySelector('.message').textContent = guess>secret_number? 'Too high':'Too low';
      score--;
      document.querySelector('.score').textContent=score;
      }
      else{
         score =0;
         document.querySelector('.score').textContent = score;
         document.querySelector('.message').textContent = 'You lose please try again';

      }
   }
}
); 
  


document.querySelector('.again').addEventListener('click',function(){
   document.querySelector('.message').textContent = 'Start guessing...';
   score = 20;
   document.querySelector('.score').textContent = score;
   document.body.style.backgroundColor = "black";
   document.querySelector('.guess').value = '';
   secret_number=Math.trunc(Math.random() * 20)+1;
})

/*document.querySelector('.message').textContent = 'Start guessing...';
score = 20;
document.querySelector('.score').textContent = score;
document.body.style.backgroundColor = "black";
document.querySelector('.guess').value = '';
secret_number = Math.trunc(Math.random() * 20) + 1;*/