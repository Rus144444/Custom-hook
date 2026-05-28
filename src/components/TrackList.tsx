import { TrackItem } from "./TrackItem.tsx"

export function TrackList(props) {
  return (
    <ul>
      {/*мапимся по трекам и передаём конкретный трек в TrackItem*/}
      {props.items.map((track) => (
        <TrackItem key={track.id} item={track} />
      ))}
    </ul>
  )
}