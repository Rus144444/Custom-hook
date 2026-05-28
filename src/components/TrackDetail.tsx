// Компонент деталей
export function TrackDetail(props) {
  if (!props.track) {
    return <div>No track</div>
  }
 
  return (
    <div>
      <h3>{props.track.title}</h3> 
      <p>id: {props.track.id}</p>
    </div>
  )
}