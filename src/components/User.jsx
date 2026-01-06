function User ({name, role, onClick}) {

    const user ={name:"Sonu",Desig:"Storage Admin"}
    return(
        <>
            <h2>{name}</h2>
             <h2>{role}</h2>
        
        <button onClick={onClick}>Click Me</button>

        </>
    )
}


export default User;