const output = document.querySelector('.text')
const value = document.querySelectorAll('.val')
const clearBth = document.querySelector('.AC')
const deleteBtn = document.querySelector('.DEL')
const equalBtn = document.querySelector('.equal')


value.forEach(val => {
    val.addEventListener('click' , () => {
        output.value += val.value
    })
})

clearBth.addEventListener('click' , () => {
    output.value = ''
})

deleteBtn.addEventListener('click' , () => {
    output.value = output.value.slice(0,-1)
})

equalBtn.addEventListener('click' , () => {
    output.value = eval(output.value)
})