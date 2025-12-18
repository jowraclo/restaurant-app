import { menuArray } from "./data.js";

const container = document.getElementById('container')
let menu
let order
const cart = []


function getDishState(id) {
    id = Number(id)
    const menuDish = menuArray.find(dish => dish.id === id)
    const cartDish = cart.find(dish => dish.id === id)
    const dishIndex = cart.indexOf(cartDish)
    return {id, menuDish, cartDish, dishIndex}
}

const diner = {
    renderMenu() {
        container.innerHTML = `
            <header>
                <h1>Jimmy's Diner</h1>
                <p class="subtitle">The best burgers and pizzas in town</p>
            </header>
            <div class="menu" id="menu"></div>
        `
        menu = document.getElementById('menu')

        menu.innerHTML = menuArray.map(({name, ingredients, id, price, emoji}) => {
                return `
                    <div class="menu-dish">
                        <span class="emoji">${emoji}</span>
                        <p class="menu-dish-info">
                            ${name}
                            <span class="ingredients">${ingredients.join(', ')}</span>
                            <span class="price">${price}$</span>
                        </p>
                        <button class="btn-add" data-dish-add="${id}">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                        </button>
                    </div>
                `
            }).join('')
    },

    order: {
        render() {
            if(!document.getElementById('order')){
                container.innerHTML += `<div class="order" id="order"></div>`
            }

            if(document.getElementById('order-complete')){
                document.getElementById('order-complete').remove()
            }

            order = document.getElementById('order')

            order.innerHTML = `
                <div class="order-header">    
                    <h2>Your order</h2>
                    <button class="btn-remove" id="btn-remove">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                            <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                        </svg>
                    </button>
                </div>
            ` + cart.map(({name, id, qty, price}) => {
                return `
                    <div class="order-dish">
                        <p>${name}</p>
                        <button class="btn-remove-dish" data-dish-remove="${id}">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <p>${price * qty}$</p>
                        <div class="order-dish-controls">
                            <button class="btn-add" data-dish-add="${id}">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                            </button>
                            <p>${qty}</p>
                            <button class="btn-reduce" data-dish-reduce="${id}">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14" />
                                </svg>
                            </button>
                        </div>
                    </div>
                `
            }).join('') + `
            <p>Total Price: ${cart.reduce((total, dish) => total + dish.price * dish.qty, 0)}$</p>
            <button id="btn-renderCardInputModal">Complete order</button>`
        },
        
        remove() {
            cart.length = 0
            document.getElementById('order').remove()
        },

        dish: {
            add(id) {
                const {id: numId, menuDish, cartDish, dishIndex} = getDishState(id)
                if(cartDish){
                    cartDish.qty++
                }else{
                    cart.push({
                        name: menuDish.name,
                        id: numId,
                        price: menuDish.price,
                        qty: 1
                    })
                }

                diner.order.render()
            },

            reduce(id) {
                const {id: numId, menuDish, cartDish, dishIndex} = getDishState(id)

                if(cartDish.qty > 1){
                    cartDish.qty--
                }else{
                    cart.splice(dishIndex, 1)
                }

                if(cart.length === 0){
                    document.getElementById('order').remove()
                }else{
                    diner.order.render()
                }
            },

            remove(id) {
                const {id: numId, menuDish,cartDish, dishIndex} = getDishState(id)
                
                cart.splice(dishIndex, 1)
                
                if(cart.length === 0){
                    document.getElementById('order').remove()
                }else{
                    diner.order.render()
                }
            },
        },

         renderCardInputModal() {
            if(document.getElementById('card')){
                document.getElementById('card').remove()
            }
            container.innerHTML += `
                <div id="card">
                    <h2>Enter card detail</h2>
                    <form id="card-detail">
                        <input 
                            type="text" 
                            name="name"
                            aria-label="Enter your name" 
                            placeholder="Enter your name"
                            required
                        />
                        <input 
                            type="text" 
                            name="number" 
                            aria-label="Enter your card number"
                            placeholder="Enter card number"
                            inputmode="numeric"
                            maxlength="12"
                            minlength="12"
                            required
                        />
                        <input 
                            type="text" 
                            name="cvv"
                            aria-label="Enter your CVV" 
                            placeholder="Enter CVV" 
                            maxlength="3"
                            inputmode="numeric"
                            pattern="[0-9]{3}"
                            required
                        />
                        <button type="submit" id="pay">Pay</button>
                    </form>
                </div>
            `
        },

        complete(e) {
            e.preventDefault()

            const cardDetail = document.getElementById('card-detail')
            const cardFormData = new FormData(cardDetail)
            let orderComplete = document.getElementById('order-complete')

            if(!orderComplete){
                orderComplete = document.createElement('div')
                orderComplete.id = 'order-complete'
                container.appendChild(orderComplete)
            }

            orderComplete.innerHTML = `
                <p>Thanks, ${cardFormData.get('name')}! Your order is on its way!</p>
            `
            
            diner.order.remove()

            document.getElementById('card').remove()
        }
    }
}

diner.renderMenu()

document.addEventListener('click', (e) => {
    if(e.target.dataset.dishAdd){
        diner.order.dish.add(e.target.dataset.dishAdd)
    }else if(e.target.dataset.dishReduce){
        diner.order.dish.reduce(e.target.dataset.dishReduce)
    }else if(e.target.dataset.dishRemove){
        diner.order.dish.remove(e.target.dataset.dishRemove)
    }else if(e.target.id === 'btn-remove'){
        diner.order.remove()
    }else if(e.target.id === 'btn-renderCardInputModal'){
        diner.order.renderCardInputModal()
    }
})

document.addEventListener('submit', (e) => {
    diner.order.complete(e)
})