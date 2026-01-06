function UserDetails ({user}) {
    return(
        <>
        <p>Name: {user.name}</p> 
        <p> Designation: {user.designation}</p>
        </>
    )
}

export default UserDetails;