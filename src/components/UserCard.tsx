export function UserCard({users}){
    const defaultAvatar = 'https://placehold.co/128?text=no+photo'

    return (
        <div style={{display: "column", margin: "20px", border: "2px solid black", padding: "20px"}}>
            <div><img src={users.avatar ?? defaultAvatar}/></div>
            <div>{users.name}</div>
            <div>{users.age >= 18 ? users.age : users.age + " 🔞"} </div>
            <div>{users.email}</div>
            <div>{users.id}</div>
        </div>
    )
}