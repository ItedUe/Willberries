const getGoods = () =>{

    const links = document.querySelector('.navigation-link')

    console.log(links)


    const getGata = () => (
        fetch("https://lessons-fd72f-default-rtdb.firebaseio.com/db.json")

        .then((res) => res.json())

        .then((data) =>{
            console.log(data)
        })
    )
    
}

getGoods()