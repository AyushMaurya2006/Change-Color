let button = document.querySelectorAll(".color");
let body = document.querySelector("body")

    button.forEach((btn)=>{
        btn.addEventListener('click',(btn)=>{
            body.style.backgroundColor=`${btn.target.value}`
        })
    })
