export function Elephant({handleFeedHealthyFood, handleFeedJunkFood, weight}){
    return(
        <div>
            <h2 style={{margin: "10px"}}>Покорми слона</h2>
            <br />
            <br />
            <div style={{fontSize: weight, margin: "10px"}}>🐘</div>
            <br />
            <br />
            <br />
            <button onClick={handleFeedHealthyFood}>Кормить слона полезной едой 🥬🍉🍌</button>
            <br />
            <button onClick={handleFeedJunkFood}>Кормить слона вредной едой 🍔🍬🍕</button>
        </div>
    )
}
