const getGoods = () =>{

    const links = document.querySelectorAll('.navigation-link')

    const getData = (name) => (
        fetch("https://lessons-fd72f-default-rtdb.firebaseio.com/db.json")

        .then((res) => res.json())

        .then((data) =>{
            localStorage.setItem(name, JSON.stringify(data.filter(item => item.gender === name)))
            const dataJSON = JSON.parse(localStorage.getItem(name))
            console.log(dataJSON)
        })
    )
    

    links.forEach((link) => {
        link.addEventListener('click', (event) =>{
            event.preventDefault()
            let name = event.target.innerHTML
            getData(name)            
        })
    })






    // localStorage.setItem('Goods',JSON.stringify([1,2,3,4,5,6]))
    // const Goods = JSON.parse(localStorage.getItem('Goods'))
    // console.log(Goods)





    // localStorage.removeItem('Goods')
    // console.log(localStorage)
}

getGoods()