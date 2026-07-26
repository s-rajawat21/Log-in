let form = document.querySelector(".body")

let login = document.querySelector('.login');
let signup = document.querySelector('.signup');

let change = document.querySelector('.para');
let change2 = document.querySelector('.para2');

signup.classList.add('hidden'); //signup is hidden//


change.addEventListener('click', ()=>{
   login.classList.add('hidden');
   signup.classList.remove('hidden');
});


change2.addEventListener('click', ()=>{
   signup.classList.add('hidden');
   login.classList.remove('hidden');
});


//login password checkbox //

let loginpass = document.querySelector('.login .pass');
let loginbox = document.querySelector('.login .box');

loginbox.addEventListener('change',()=>{
   loginpass.type = loginbox.checked? 'text': 'password';
   console.log(loginpass.type = loginbox.checked? 'text': 'password');
});

//signup password checkbox //

let signuppass = document.querySelector('.signup .pass');
let signupbox = document.querySelector('.signup .box');

signupbox.addEventListener('change',()=>{
   signuppass.type = signupbox.checked? 'text': 'password';
});



//done mesg//
let msg = document.querySelector(".msg");

msg.classList.add('hidden');



// button work//
let forms = document.querySelectorAll("form");


forms.forEach((form)=>{
  form.addEventListener('submit', (e)=>{
   e.preventDefault();
   msg.classList.remove('hidden');
   login.classList.add('hidden');
   signup.classList.add('hidden');
   console.log("heelo");
   msg.innerText =  "Done !";
});
});
 



