const cart = function () {
    const cartBtn = document.querySelector('.button-cart')
    const cart = document.getElementById('modal-cart')
    const closeBtn = cart.querySelector('.modal-close')
    const goodsContainer = document.querySelector('.long-goods-list')
    const cartTable = document.querySelector(".cart-table__goods")
    const modalForm = document.querySelector(".modal-form")



    const deleteCartItem = (id) => {
        const cart = JSON.parse(localStorage.getItem('cart'))  
        
        const newCart = cart.filter(good =>{
            return good.id !== id 
        })


        localStorage.setItem('cart', JSON.stringify(newCart))
        renderCartGoods(JSON.parse(localStorage.getItem('cart')) )
        if (localStorage.getItem('cart') === "[]") {
            const TotalPrice = document.querySelector(".card-table__total")
            TotalPrice.innerHTML = `<th class="card-table__total" colspan="2">0</th>`
            localStorage.removeItem('cart')
        }
    }
    
    const plusCartItem = (id) => {
        const cart = JSON.parse(localStorage.getItem('cart'))  
        
        const newCart = cart.map(good => {
                if(good.id === id){
                    good.count++
                }
                return good 
            })

        localStorage.setItem('cart', JSON.stringify(newCart))
        renderCartGoods(JSON.parse(localStorage.getItem('cart')) )
        
    }
    const minusCartItem = (id) => {
        const cart = JSON.parse(localStorage.getItem('cart'))  
         const newCart = cart.map(good => {
                if(good.id === id){
                    console.log(good.count)
                    if (good.count > 1) {
                        good.count--
                    }else if(good.count <= 1){
                        good.count--
                        deleteCartItem(good.id)
                        Exit();
                    }
                    
                }
                return good 
            })

        localStorage.setItem('cart', JSON.stringify(newCart))
        renderCartGoods(JSON.parse(localStorage.getItem('cart')) )
    }


    const addToCart = (id) =>{
        const goods = JSON.parse(localStorage.getItem('goods'))
        const clikedGood = goods.find(good => good.id === id)
        const cart = localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : []    
        
        
        console.log(clikedGood)
        if(cart.some(good => good.id === clikedGood.id)){
            cart.map(good => {
                if(good.id === clikedGood.id){
                    good.count++
                }
                return good 
            })
        }else{
            clikedGood.count = 1
            cart.push(clikedGood)
        }

        
        localStorage.setItem('cart', JSON.stringify(cart))
    }
    
    const renderCartGoods = (goods) => {
        cartTable.innerHTML = ''
        let total = 0
        
        goods.forEach(good => {
            let total2 = 0
            
            const tr = document.createElement('tr')
            tr.innerHTML = `
                <tr>
						<td>${good.name}</td>
						<td>${good.price}$</td>
						<td><button class="cart-btn-minus"">-</button></td>
						<td>${good.count}</td>
						<td><button class="cart-btn-plus"">+</button></td>
						<td>${total2 = (+good.price * +good.count)}$</td>
						<td><button class="cart-btn-delete"">x</button></td>
					</tr>
            `
            cartTable.append(tr)


            tr.addEventListener('click', (e) => {
                if(e.target.classList.contains('cart-btn-minus')){
                    minusCartItem(good.id)
                }else if(e.target.classList.contains('cart-btn-plus')){
                    plusCartItem(good.id)
                }else if (e.target.classList.contains('cart-btn-delete')){
                    deleteCartItem(good.id)
                }
            })
            const TotalPrice = document.querySelector(".card-table__total")
            TotalPrice.innerHTML = `<th class="card-table__total" colspan="2">${total = total + total2}</th>`
        })
    }


    const sendForm = () => {
        const cartArray = localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : []


        fetch('https://jsonplaceholder.typicode.com/posts', {
            method : 'POST',
            body: JSON.stringify({
                cart: cartArray,
                name: '',
                phone: ''
            })
        }).then(() => {
            cart.style.display = ''
        })
    }

    
    modalForm.addEventListener('submit', (e) => {
        e.preventDefault()
        sendForm()
    })

    cartBtn.addEventListener('click',function (){

        const cartArray = localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : []   
        
        renderCartGoods(cartArray)

        cart.style.display = 'flex'
    })


    closeBtn.addEventListener('click',function (){
        cart.style.display = ''
    })


    cart.addEventListener('click', (event) => {
        if(!event.target.closest('.modal') && event.target.classList.contains('overlay')){
            cart.style.display = ''
        }
    })

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape'){
            cart.style.display = ''
        }
    })




    if (goodsContainer) {
        goodsContainer.addEventListener('click', (event) => {

            if (event.target.closest('.add-to-cart')){
                const buttonToCart = event.target.closest('.add-to-cart')
                const goodID = buttonToCart.dataset.id
                
                addToCart(goodID)

                
            }
        })
    }

    

    


}

cart()