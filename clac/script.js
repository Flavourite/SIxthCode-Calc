'use strict';

const display = document.querySelector('.display')
const answer = document.querySelector('.answer')
const numbers = document.querySelectorAll('.numbers')

numbers.forEach(number => {
    number.addEventListener('click', () => {
        if (number.textContent !== 'AC' &&
            number.textContent !== 'DEL' &&
            number.textContent !== '%' &&
            number.textContent !== '+' &&
            number.textContent !== '-' &&
            number.textContent !== '×' &&
            number.textContent !== '/' &&
            number.textContent !== '=' &&
            number.textContent !== '.') {
            display.textContent += +number.textContent
        }
        if (number.textContent === '+' ||
            number.textContent === '-' ||
            number.textContent === '/' ||
            number.textContent === '.') {
            display.textContent += number.textContent
        }
        if (number.textContent === 'AC') {
            display.textContent = ''
            answer.textContent = "0"
        }
        if (number.textContent === 'DEL') {
            display.textContent = display.textContent.slice(0, -1)
        }
        if (number.textContent === '%') {
            answer.textContent = eval(display.textContent) / 100
        }
        if (number.textContent === '×') {
            display.textContent += '*'
        }

        if (number.textContent === '=') {
            answer.textContent = eval(display.textContent)
        }
        answer.textContent = eval(display.textContent)

    })
})