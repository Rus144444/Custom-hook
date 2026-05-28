import { useState } from "react"
import { Users } from "./components/Users"
import { ProductList } from "./components/ProductList"
import { TrackList } from "./components/TrackList"
import { TrackDetail } from "./components/TrackDetail"
import { Game } from "./components/Game"
 
export function App() {
  console.log('🔶 App')
  const products = [
    { id: 1, name: "Хлеб", price: 30, category: "Выпечка" },
    { id: 2, name: "Молоко", price: 60, category: "Молочные" },
    { id: 3, name: "Яблоки", price: 120, category: "Фрукты" },
  ]

  const [tracks] = useState([
    { id: 1, title: "Bruno Mars - Uptown Funk" },
    { id: 2, title: "Eminem - Lose Yourself" },
    { id: 3, title: "Rihanna - Diamonds" },
  ])
 
  const [selectedTrackId, setSelectedTrackId] = useState(1)
 
  const selectedTrack = tracks.find((track) => track.id === selectedTrackId)
 
  return (
    <div>
      <div style={{marginBottom: "100px", paddingTop: "50px" }}>
        <Game/>
      </div>
      <div style={{background: "black", width: "100%", height:"20px"}}></div>
      <h1>Product task</h1>
      <ProductList items={products}/>
      <div style={{background: "black", width: "100%", height:"20px"}}></div>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", margin: "20px" }}>
      <Users/>
      <div style={{background: "black", width: "100%", height:"20px"}}></div>
        <button
          onClick={() => {
            setSelectedTrackId(selectedTrackId + 1)
          }}
        >
          Next
        </button>
        <hr />
        <TrackList items={tracks} /> 
        <hr />
        <TrackDetail track={selectedTrack} /> 
      </div>
    </div>
  )
}