const xhr = new XMLHttpRequest();

xhr.addEventListener('load',()=>
{
  console.log(xhr.response);
}); // listens/waits to run

xhr.open('GET', 'https://supersimplebackend.dev/images/apple.jpg'); //type,url
xhr.send(); //asynchronous code

