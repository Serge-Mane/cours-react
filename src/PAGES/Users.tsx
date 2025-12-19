type User={
    id:string;
    gender: string;
    picture: string;
    firstName:string;
    lastName: string;
    email:string;
    phone: string;
    address:string;
    about: string;
}

type Props={
    users:User[];
}
function Users(props:Props){
    const users=props.users;
    return (
        <section className="grid md:grid-cols-3 gap-4">
            {users.map((user:User)=>(
                <article className="text-base rounded-lg bg-gray-100 border  border-gray-800 p-1.5">
                    <h3 className="text-lg">{user.firstName}{user.lastName}</h3>
                    <p>{user.email}</p>
                    <p>{user.phone}</p>
                </article>
            ))}
        </section>
    )
}

export default Users;