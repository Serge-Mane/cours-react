type User={
    id:string;
    gender: string;
    picture: string;
    firstName:string;
    lastName: string;
    email?:string;
    phone: string;
    address:string;
    about: string;
}

type Props={
    users:User[];
}
function Users({users}:Props){
    //const users=props.users; ou
    //const {users}=props; ou au depart de la fonction sont toutes equivalente
    return (
        <section className="grid md:grid-cols-3 gap-4">
            {users.map(({firstName,lastName,email="Indisponible",phone}:User)=>(
                <article className="text-base rounded-lg bg-gray-300 border  border-gray-800 p-1.5">
                    <h3 className="text-lg">{firstName}{lastName}</h3>
                    <p>{email}</p>
                    <p>{phone}</p>
                </article>
            ))}
        </section>
    )
}

export default Users;