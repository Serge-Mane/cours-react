import { useState } from "react";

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
    const [usersSorted,setUsersSorted]=useState(users);
    //fonction flecher
    const sortBy=(field:string,value:string)=>{
        console.log(field)
        const result=usersSorted.sort((firstUser:User,secondUser:User)=>{
            const fieldInFirstUser=firstUser[field as keyof User] || "";
            const fieldInSecondUser=secondUser[field as keyof User] ||"";

            let order=1;
            if(value=="male"){
                order=-1;
            }

            let sortResult=0;
            if(fieldInFirstUser > fieldInSecondUser){
               sortResult=1;
            }
            if(fieldInFirstUser < fieldInSecondUser){
                sortResult= -1;
            }
            return sortResult * order;
        });
        setUsersSorted([...result]);
    };

    return (
        <section >
            <div className="flex justify-end items-center tex-sm mb-2 gap-2">
                <span>Trier par...</span>
                <button type="button" className="border border-gray-200 bg-gray-50 rounded-md py-1 px-2 text-sm" onClick={()=>sortBy("gender","male")}>Hommes</button>
                <button type="button" className="border border-gray-200 bg-gray-50 rounded-md py-1 px-2 text-sm" onClick={()=>sortBy("gender","female")}>Femmes</button>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
            {usersSorted.map(({id,firstName,lastName,email="Indisponible",phone,gender}:User)=>(
                <article className="text-base rounded-lg bg-gray-300 border  border-gray-800 p-1.5" key={id}>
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