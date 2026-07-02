let date=document.getElementById('date');
let btn=document.getElementById('btn');
let age=document.getElementById('age');

btn.addEventListener('click' , ()=>{
    let birthDate=new Date(date.value);
    let today=new Date();

    let years=today.getFullYear() - birthDate.getFullYear();

    // check if birthday comes in this year

    if(
        today.getMonth() < birthDate.getMonth() ||
         today.getMonth() === birthDate.getMonth() &&
         today.getDate() < birthDate.getDate()
        ){
            years --;

        }
        age.innerHTML = 'Your age is ' + years + ' years old';
})