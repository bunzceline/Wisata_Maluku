document.addEventListener('DOMContentLoaded', function() {
    const nav = document.querySelector('nav');
    function updateNav() {
        if (window.scrollY > 600) {
            nav.classList.add('color');
        } else {
            nav.classList.remove('color');
        }
    }
    window.addEventListener('scroll', updateNav);
    updateNav(); // set initial state
});



let next = document.querySelector('.next')
let prev = document.querySelector('.prev')

next.addEventListener('click', function(){
    let items = document.querySelectorAll('.item')
    document.querySelector('.slide').appendChild(items[0])
})

prev.addEventListener('click', function(){
    let items = document.querySelectorAll('.item')
    document.querySelector('.slide').prepend(items[items.length - 1]) // here the length of items = 6
})