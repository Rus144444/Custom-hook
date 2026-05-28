import {ProductItem} from "./ProductItem"

export function ProductList ({items}){
    console.log('📋 ProductList')

    return(
        <ul style={{listStyle: "none"}}>
            {items.map((item) => <ProductItem key={item.id} products={item}/>)}
        </ul>
    )
}