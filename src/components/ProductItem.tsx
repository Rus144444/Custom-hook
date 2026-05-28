import { useState } from "react"

export function ProductItem ({products}){
    console.log('🧺 ProductItem')
    const [inCart, setInCart] = useState(false)

    const handleClick = () => {
         if (inCart) {
            alert(`Товар ${products.name} удалён из корзины`)
            setInCart(false)
        } else {
            alert(`Товар ${products.name} добавлен в корзину`)
            setInCart(true)
        }
    }

    return (
        <li style={{padding: "10px", border: "2px solid black", margin:"20px", width: "200px"}}>
            <div>
                <div>name: {products?.name}</div>
                <div>id: {products?.id}</div>
                <div>price: {products?.price}</div>
                <div>product:  {products?.category}</div>
                <button style={inCart ? { background: "yellow" } : null} onClick={handleClick}> {inCart ? "убрать из корзины" : "добавить в корзину"}</button>
            </div>
        </li>
    )
}