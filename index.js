import { menuArray } from "./data.js";

const menu = document.getElementById('menu')
const order = document.getElementById('order')
const checkout = document.getElementById('checkout')
const orderComplete = document.getElementById('order-complete')
const cart = []

function clearHtmlTag(htmlTag) {
    htmlTag.innerHTML = ""
}

function getDishState(id) {
    id = Number(id)
    const menuDish = menuArray.find(dish => dish.id === id)
    const cartDish = cart.find(dish => dish.id === id)
    const dishIndex = cart.indexOf(cartDish)
    return {id, menuDish, cartDish, dishIndex}
}

const diner = {
    renderMenu() {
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
            clearHtmlTag(orderComplete)

            order.classList.remove("hidden")
            
            orderComplete.classList.add("hidden")
            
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
                        <p>${price * qty}$</p>
                        <button class="btn-remove-dish" data-dish-remove="${id}">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                            </svg>
                        </button>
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
            <p class="total-price">Total Price: <span>${cart.reduce((total, dish) => total + dish.price * dish.qty, 0)}$</span></p>
            <button class="btn-renderCheckout" id="btn-renderCheckout">Complete order</button>`
        },
        
        remove() {
            cart.length = 0
            clearHtmlTag(order)
            order.classList.add("hidden")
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
                    diner.order.remove()
                }else{
                    diner.order.render()
                }
            },

            remove(id) {
                const {id: numId, menuDish,cartDish, dishIndex} = getDishState(id)
                
                cart.splice(dishIndex, 1)
                
                if(cart.length === 0){
                    diner.order.remove()
                }else{
                    diner.order.render()
                }
            },
        },

         renderCheckout() {
            clearHtmlTag(orderComplete)
            checkout.classList.remove("hidden")
            checkout.classList.add("modal")
            
            checkout.innerHTML = `
                <h2>Enter card details</h2>
                <form class="card-details" id="card-details">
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
            `
        },

        complete(e) {
            e.preventDefault()

            orderComplete.classList.remove("hidden")

            const cardDetails = document.getElementById('card-details')
            const cardFormData = new FormData(cardDetails)

            orderComplete.innerHTML = `
                <p>Thanks, ${cardFormData.get('name')}! Your order is on its way!</p>
            `
            
            diner.order.remove()

            clearHtmlTag(checkout)
            checkout.classList.remove("modal")
            checkout.classList.add("hidden")
        }
    }
}

diner.renderMenu()

document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-dish-add]')
    const reduceBtn = e.target.closest('[data-dish-reduce]')
    const removeDishBtn = e.target.closest('[data-dish-remove]')
    if (addBtn) {
        diner.order.dish.add(addBtn.dataset.dishAdd)
    } else if (reduceBtn) {
        diner.order.dish.reduce(reduceBtn.dataset.dishReduce)
    } else if (removeDishBtn) {
        diner.order.dish.remove(removeDishBtn.dataset.dishRemove)
    } else if (e.target.closest('#btn-remove')) {
        diner.order.remove()
    } else if (e.target.closest('#btn-renderCheckout')) {
        diner.order.renderCheckout()
    }
})

document.addEventListener('submit', (e) => {
  if (e.target.id === 'card-details') {
    diner.order.complete(e)
  }
})