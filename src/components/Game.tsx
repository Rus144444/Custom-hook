import { useState } from "react"
import { Counter } from "./Counter"
import { Elephant } from "./Elephant"
import { Congratulations } from "./Congratulations"
import { GameOver } from "./GameOver"

export function Game(){
    const [value, setValue] = useState("Counter")
    const [weight, setWeight] = useState(100)
    
    const heandelChangesElephant = () => {
        setValue("Elephant")
    }

    const heandelChangesCounter = () => {
        setValue("Counter")
        setWeight(100)
    }

     const handleFeedHealthyFood = () => {
        setWeight(weight + 20)
    }

    const handleFeedJunkFood = () => {
        setWeight(weight - 20)
    }

    const heandelResetGame = () => {
          setValue("Counter")
          setWeight(100)
    }

    return(
        <div>
            <h1>Game boy</h1>
            {value ==="Counter" && <Counter onClick={heandelChangesElephant}/>}
            {value === "Elephant" && weight < 200 && weight > 20 &&<Elephant weight={weight} handleFeedHealthyFood={handleFeedHealthyFood} handleFeedJunkFood={handleFeedJunkFood} />}
            {weight >= 200 &&  <Congratulations onClickReset={heandelResetGame} />}
            {weight <= 20 && <GameOver onClick={heandelChangesCounter} />}
        </div>
    )
}