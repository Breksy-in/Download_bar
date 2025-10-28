const btn = document.querySelector('button')
const percent = document.querySelector('#percent')
const growth = document.querySelector('#growth')

let grow=0
btn.addEventListener('click', function(){
    let int = setInterval(function(){
        grow++
        percent.innerHTML = grow+'%'
        growth.style.width= grow+'%'
    },50)
    
    setTimeout(() => {
        clearInterval(int)
        btn.innerHTML = 'Downloaded'
        btn.style.opacity = 0.5
    }, 5000);   // time: 50*100 = 5000

})