function extractNumbers(str) {
    return str.match(/\d/g)?.map(Number) || [];
}

extractNumbers("a1fg5hj6");

//2

function fibonacci(a = 0, b = 1) {
    if (a > 144) return;

    console.log(a);

    setTimeout(() => {
        fibonacci(b, a + b);
    }, 1000);
}

fibonacci();


//3

async function getProductTitles() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();

        data.forEach(product => {
            console.log(product.title);
        });

    } catch (error) {
        console.error('Ошибка запроса:', error);
    }
}

getProductTitles();


//4

const colorsDiv = document.getElementById('colors');

colorsDiv.addEventListener('click', (event) => {
    if (event.target.tagName === 'BUTTON') {
        document.body.style.backgroundColor = event.target.innerText;
    }
});

//5

const box = document.getElementById('box');
const btn = document.getElementById('toggleBtn');

btn.addEventListener('click', () => {
    box.classList.toggle('hidden');

    btn.innerText = box.classList.contains('hidden')
        ? 'Показать'
        : 'Скрыть';
});

//6

let count = 0;
const counterEl = document.getElementById('counter');

const interval = setInterval(() => {
    count++;
    counterEl.textContent = count;

    if (count === 100) {
        clearInterval(interval);
    }
}, 1);

//7

const button = document.getElementById('loadBtn');

async function getData() {
    try {
        const response = await fetch('/new.json');

    if (!response.ok) {
        throw new Error('Ошибка загрузки файла');
    }

const data = await response.json();
    console.log(data);

    } catch (error) {
        console.error('Ошибка:', error);
    }
}

button.addEventListener('click', getData);
