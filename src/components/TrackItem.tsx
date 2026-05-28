import { useState } from "react"

export function TrackItem(props) {
  const [likes, setLikes] = useState(0) 
 
  return (
    <li>
      {props.item.title} - <span onClick={() => setLikes(likes + 1)}>likes: {likes}</span>
    </li>
  )
}