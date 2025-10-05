const submitBtn = document.querySelector('.long-btn');

const section1 = document.querySelector('.sec-1');
const section2 = document.querySelector('.sec-2');

const ratMes = document.querySelector('.rating');

const btn1 = document.querySelector('.btn-1');
const btn2 = document.querySelector('.btn-2');
const btn3 = document.querySelector('.btn-3');
const btn4 = document.querySelector('.btn-4');
const btn5 = document.querySelector('.btn-5');

btn1.addEventListener('click', () => {
    ratMes.textContent = 'You selected 1 out of 5';
});
btn2.addEventListener('click', () => {
    ratMes.textContent = 'You selected 2 out of 5';
});
btn3.addEventListener('click', () => {
    ratMes.textContent = 'You selected 3 out of 5';
});
btn4.addEventListener('click', () => {
    ratMes.textContent = 'You selected 4 ouf ot 5';
});
btn5.addEventListener('click', () => {
    ratMes.textContent = 'You selected 5 out 5'
});


submitBtn.addEventListener('click', () => {
    if (ratMes.textContent == '') {
        alert("Don't forget to rate us😁")
    } else {
        section1.classList.add('d-none');
        section2.classList.remove('d-none');
    }
});
