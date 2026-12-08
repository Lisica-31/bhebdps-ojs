const URL = 'https://students.netoservices.ru/nestjs-backend/slow-get-courses';

const itemsEl = document.getElementById('items');
const loaderEl = document.getElementById('loader');

function renderItems(valute) {
    itemsEl.innerHTML = '';

    Object.values(valute).forEach((currency) => {
        const item = document.createElement('div');
        item.classList.add('item');

        const code = document.createElement('div');
        code.classList.add('item__code');
        code.textContent = currency.CharCode;

        const value = document.createElement('div');
        value.classList.add('item__value');
        value.textContent = currency.Value;

        const currencyEl = document.createElement('div');
        currencyEl.classList.add('item__currency');
        currencyEl.textContent = 'руб.';

        item.append(code, value, currencyEl);
        itemsEl.append(item);
    });
}

//ссылка на валюты не работает, это тестовые данные для проверки работоспособности кода
async function test() {
    await new Promise((resolve) => setTimeout(resolve, 1200));

    return {
        USD: { CharCode: 'USD', Value: 90.5 },
        EUR: { CharCode: 'EUR', Value: 98.2 },
        CNY: { CharCode: 'CNY', Value: 12.4 },
    };
}


function loadCourses() {
    loaderEl.classList.add('loader_active');

    test()
        .then((valute) => {
        renderItems(valute);
        })
        .catch((error) => {
        console.error('Не удалось загрузить курсы валют:', error);
        })
        .finally(() => {
        loaderEl.classList.remove('loader_active');
        });


    // fetch(URL)
    //     .then((response) => {
    //     if (!response.ok) {
    //         throw new Error(`Ошибка запроса: ${response.status}`);
    //     }
    //     return response.json();
    //     })
    //     .then((data) => {
    //     renderItems(data.response.Valute);
    //     })
    //     .catch((error) => {
    //     console.error('Не удалось загрузить курсы валют:', error);
    //     })
    //     .finally(() => {
    //         loaderEl.classList.remove('loader_active');
    // });
}

loadCourses();
