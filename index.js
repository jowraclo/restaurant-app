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
            <div id="menu"></div>
        `
        menu = document.getElementById('menu')

        menu.innerHTML = menuArray.map(({name, ingredients, id, price, emoji}) => {
                return `
                    <span class="emoji">${emoji}</span>
                    <p>
                        ${name}
                        <span class="ingredients">${ingredients.join(', ')}</span>
                        <span class="price">${price}</span>
                    </p>
                    <button class="btn-add" data-dish-add="${id}">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                    </button>
                `
            }).join('')
    },

    order: {
        render() {
            if(!document.getElementById('order')){
                container.innerHTML += `<div id="order"></div>`
            }

            if(document.getElementById('order-complete')){
                document.getElementById('order-complete').remove()
            }

            order = document.getElementById('order')

            order.innerHTML = `<h2>Your order</h2>` + `<button id="btn-remove">remove order</button>` + cart.map(({name, id, qty, price}) => {
                return `
                    <p>${name}</p>
                    <p>${price * qty}</p>
                    <button data-dish-remove="${id}">remove</button>
                    <div>
                        <button class="btn-add" data-dish-add="${id}">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                        </button>
                        <button data-dish-reduce="${id}">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                        </button>
                        <p>${qty}</p>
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
                        >
                        <input 
                            type="text" 
                            name="number" 
                            aria-label="Enter your card number"
                            placeholder="Enter card number"
                            inputmode="numeric"
                            maxlength="12"
                            minlength="12"
                            required
                        >
                        <input 
                            type="text" 
                            name="cvv"
                            aria-label="Enter your CVV" 
                            placeholder="Enter CVV" 
                            maxlength="3"
                            inputmode="numeric"
                            pattern="[0-9]{3}"
                            required
                        >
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
    }else if(e.target.id === 'pay'){
        diner.order.complete(e)
    }
})