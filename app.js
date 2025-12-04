const minusBtn = document.querySelector(".minus-btn")
const plusBtn = document.querySelector(".plus-btn")
const result = document.querySelector(".result")
const input = document.querySelector(".input")
const resetBtn = document.querySelector(".reset-btn")



plusBtn.addEventListener("click", () => {
    const countValue = parseInt(result.innerText)
    const changevalue = parseInt(input.value)
    result.innerText = countValue+changevalue;

})
minusBtn.addEventListener("click", () => {
    const countValue = parseInt(result.innerText)
    const changevalue = parseInt(input.value)
    result.innerText = countValue-changevalue;

})


resetBtn.addEventListener("click",()=>{
    result.innerText = 0
})

