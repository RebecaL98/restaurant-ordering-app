import menuArray from "./data.js"

const itemsContainer = document.getElementById("items-container")
const orderContainer = document.getElementById("order-container")
const paymentModal = document.querySelector(".payment-modal")
const form = document.getElementById("payment-form")
const confirmationMessage = document.getElementById("confirmation-message")

let orderItems = []

    itemsContainer.addEventListener('click', function(e) {
        if (e.target.dataset.id !== undefined) {
           const menuItem = menuArray.find(item => {
                return item.id === Number(e.target.dataset.id) 
           }) 
           orderItems.push(menuItem)
           renderOrder()
        } 
    })
    
    orderContainer.addEventListener('click', function(e) {
        if (e.target.dataset.id !== undefined) {
           const itemIndex = orderItems.findIndex(item => 
           item.id === Number(e.target.dataset.id
           ))
           orderItems.splice(itemIndex, 1)
           renderOrder()
        } else if (e.target.id === "complete-order-btn") {
            paymentModal.classList.remove('hidden')
        }
        })
        
        form.addEventListener("submit", function(e) {
            e.preventDefault()
            const data = new FormData(form)
            const name = data.get('customerName')
            paymentModal.classList.add('hidden')
            orderContainer.classList.add('hidden')
            confirmationMessage.classList.remove('hidden')
            confirmationMessage.innerHTML = `<p>Thanks, ${name}! Your order is on its way!</p>`
            form.reset()
            orderItems = []
        })
        
        document.addEventListener("click", function(e) {
            const isModalOpen = !paymentModal.classList.contains('hidden')
            const clickOutside = !paymentModal.contains(e.target)
            
            if (isModalOpen && clickOutside && e.target.id !== "complete-order-btn") {
                paymentModal.classList.add('hidden')
            }
        })
        
        function renderOrder() {
            if (orderItems.length) {
                const total = orderItems.reduce((sum, item) => sum + item.price, 0)
                orderContainer.classList.remove('hidden')
                
                const orderItemsHTML = orderItems.map(item => {
                     return `
                            <div class="order-item-details">
                                <h3 class="header-three">${item.name}</h3>
                                <button type="button" data-id="${item.id}">remove</button>
                                <span class="price">$${item.price}</span>
                            </div>
                        `
                }).join('')
                
                orderContainer.innerHTML = ` <h2>Your order</h2>
                    <div id="order-items" class="order-items">
                    ${orderItemsHTML}
                    </div>
                    <div class="total-price">
                        <h3 class="header-three">Total Price:</h3>
                        <span id="total-price" class="price">$${total}</span>
                    </div>
                    
                    <button class="complete-order-btn" id="complete-order-btn" type="button">Complete order</button>`
                } else {
                    orderContainer.classList.add('hidden')
                }
                confirmationMessage.classList.add('hidden')
        }

    function renderMenu() {
    const menuItems = menuArray.map(item => {
            const ingredients = item.ingredients.join(', ')
            return  `<div class="item"> 
                            <img src="${item.image}" alt="An icon of ${item.name} ">
                                <div class="item-details">
                                    <h3 class="header-three">${item.name}</h3>
                                    <p class="item-description">${ingredients}</p>
                                    <span class="price">$${item.price}</span>
                                </div>
                            <button type="button" class="add-btn" data-id="${item.id}" aria-label="Add ${item.name} to order">+</button>
                        </div>`
        }).join('')
        itemsContainer.innerHTML = menuItems
    }

    renderMenu()
