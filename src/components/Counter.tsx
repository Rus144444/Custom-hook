import { useState } from "react"

export function Counter({onClick}){
    const [value, setValue] = useState(1)

    const headerCounter = () => {
        if(value + 1 === 5){
            onClick()
        }

        setValue(value + 1)
    }

    return(

        <div>
            <h2>Нажми на кнопку 4 раза, чтобы увидеть слона</h2>
             <button onClick={headerCounter}> Button counter {value}</button>
        </div>
    )
}