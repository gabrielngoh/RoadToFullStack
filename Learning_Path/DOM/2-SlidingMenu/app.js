const para = document.querySelector('p')
const list = document.querySelector('ul')
let isClicked = false
para.addEventListener('click', ()=>{ 
    if(isClicked)
    {
        list.classList.add("FoodList")
        isClicked = false
        
    }
    else 
    {
        list.classList.remove("FoodList")
        isClicked = true
        
    }
} )