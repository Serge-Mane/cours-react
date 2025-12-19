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
    let usersSorted: User[]=users;
    //fonction flecher
    const sortBy=(field:string)=>{
        console.log(field)
        usersSorted=usersSorted.sort((firstUser:User,secondUser:User)=>{
            const fieldInFirstUser=firstUser[field as keyof User] || "";
            const fieldInSecondUser=secondUser[field as keyof User] ||"";

            if(fieldInFirstUser > fieldInSecondUser){
                return 1;
            }
            if(fieldInFirstUser < fieldInSecondUser){
                return -1;
            }
            return 0;
        })
    };

    return (
        <section >
            <div className="flex justify-end items-center tex-sm mb-2 gap-2">
                <span>Trier par...</span>
                <button type="button" className="border border-gray-200 bg-gray-50 rounded-md py-1 px-2 text-sm" onClick={()=>sortBy("male")}>Hommes</button>
                <button type="button" className="border border-gray-200 bg-gray-50 rounded-md py-1 px-2 text-sm" onClick={()=>sortBy("female")}>Femmes</button>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
            {usersSorted.map(({firstName,lastName,email="Indisponible",phone,gender}:User)=>(
                <article className="text-base rounded-lg bg-gray-300 border  border-gray-800 p-1.5">
                    <h3 className="text-lg">{gender} {firstName} {lastName}</h3>
                    <p>{email}</p>
                    <p>{phone}</p>
                </article>
            ))}
            </div>
        </section>
    )
}

export default Users;