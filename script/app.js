// const products = {
//     crazy: {
//         name: 'Crazy',
//         price: 31000,
//         img: 'images/products/burger-1.png',
//         amount: 0,
//         get totalSumm() {
//             return this.amount * this.price;
//         }
//     },
//     crazy: {
//         name: 'Crazy',
//         price: 31000,
//         img: 'images/products/burger-1.png',
//         amount: 0,
//         get totalSumm() {
//             return this.amount * this.price;
//         }
//     },
//     crazy: {
//         name: 'Crazy',
//         price: 31000,
//         img: 'images/products/burger-1.png',
//         amount: 0,
//         get totalSumm() {
//             return this.amount * this.price;
//         }
//     },
//     crazy: {
//         name: 'Crazy',
//         price: 31000,
//         img: 'images/products/burger-1.png',
//         amount: 0,
//         get totalSumm() {
//             return this.amount * this.price;
//         }
//     },
// }; // база данных для продуктов

const products = {};

function getProducts() {
    const allProducts = document.querySelectorAll('.wrapper__list-card'); // []
    for (let i = 0; i < allProducts.length; i++) {
        const key = allProducts[i].getAttribute('id');
        const price = allProducts[i].querySelector('.wrapper__list-text').innerHTML;
        products[key] = {
            name: allProducts[i].querySelector('.wrapper__list-title').innerHTML,
            img: allProducts[i].querySelector('.wrapper__list-image').getAttribute('src'),
            amount: 0,
            price: Number(price.split(' ')[0] + price.split(' ')[1]),
            get totalSumm() {
                return this.amount * this.price;
            }
        }
    }
}
getProducts();


const wrapperNavBarBtn = document.querySelector('.wrapper__navbar-btn');
const wrapperNavBarBasket = document.querySelector('.wrapper__navbar-basket');
const wrapperNavBarClose = document.querySelector('.wrapper__navbar-close');

wrapperNavBarBtn.addEventListener('click', () => {
    wrapperNavBarBasket.classList.toggle('active');
});

wrapperNavBarClose.addEventListener('click', () => {
    wrapperNavBarBasket.classList.remove('active');
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('main')) {
        wrapperNavBarBasket.classList.remove('active');
    }
});

const wrapperListBtn = document.querySelectorAll('.wrapper__list-btn');

wrapperListBtn.forEach(btn => {
    btn.addEventListener('click', () => {
        const parent = btn.closest('.wrapper__list-card');
        const parentId = parent.getAttribute('id');
        products[parentId].amount++;
        basket();
    });
});

const wrapperNavBarTotalPrice = document.querySelector('.wrapper__navbar-totalprice');
const wrapperNavBarCount = document.querySelector('.warapper__navbar-count');
const wrapperNavBarCheckList = document.querySelector('.wrapper__navbar-checklist');


function basket() {
    const allProducts = [];

    for (const key in products) {
        const pr = products[key];
        const productCard = document.querySelector(`#${pr.name.toLowerCase()}`);
        if (pr.amount) {
            productCard.querySelector('.wrapper__list-count').classList.add('active');
            productCard.querySelector('.wrapper__list-count').innerHTML = pr.amount;
            allProducts.push(pr);
        } else {
            productCard.querySelector('.wrapper__list-count').classList.remove('active');
        }
    }
    wrapperNavBarCheckList.innerHTML = '';
    for (let i = 0; i < allProducts.length; i++) {
        wrapperNavBarCheckList.innerHTML += addProductItem(allProducts[i])
    }

    wrapperNavBarTotalPrice.innerHTML = getTotalSumm();
    wrapperNavBarCount.innerHTML = getTotalCount();
    wrapperNavBarCount.classList.add('active');
}


function addProductItem(product) {
    const className = 'wrapper__navbar-'

    return `
    <div class='${className}product'>
        <div class='${className}info'>
            <img class="${className}productImage" src="${product.img}" alt="productImage"/>
            
                <div class="${className}infoSub">

                    <p class="${className}infoName">${product.name}</p>
                    <p class="${className}infoPrice">${product.price}</p>
            
                </div >
        </div>
            <div class="${className}option" id="${product.name.toLowerCase()}_card">
                <button class="${className}symbol fa-minus" data-symbol="-">-</button>
                <output class="${className}count">${product.amount}</output>
                <button class="${className}symbol fa-plus" data-symbol="+">+</button>
            </div>
    </div>`;
}
window.addEventListener("click", (e) => {
    const btn = e.target;
    if (btn.classList.contains("wrapper__navbar-symbol")) {
        const attr = btn.getAttribute("data-symbol");
        const parent = btn.closest(".wrapper__navbar-option");
        const parentId = parent.getAttribute("id").split("_")[0];
        if (attr == "-") {
            products[parentId].amount--;
        } else if (attr == "+") {
            products[parentId].amount++;
        }
        basket();
    }
});

function getTotalSumm() {
    let total = 0;
    for (const key in products) {
        total += products[key].totalSumm;
    }
    return total;
}

function getTotalCount() {
    let total = 0;
    for (const key in products) {
        total += products[key].amount;
    }
    return total;
}

const basketCheckBtn = document.querySelector('.wrapper__navbar-bottom')
const printBody = document.querySelector('.print__body');
const printFooter = document.querySelector('.print__footer');

basketCheckBtn.addEventListener('click', () => {
    printBody.innerHTML = '';
    for (const key in products) {
        const { name, totalSumm, amount } = products[key]
        if (amount) {
            printBody.innerHTML += `
            <div class='print__body-item'>
                <p class='print__body-item_name'>
                <span class='name'>${name}</span>
                <span class='count'>${amount}</span>
                </p>
                <p class='print__body-item-summ'>
                ${totalSumm}
                </p>
            </div>
            `;
        }
    }
    printFooter.innerHTML = getTotalSumm()


    window.print()
})