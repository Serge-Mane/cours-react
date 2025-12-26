import { useEffect, useState } from "react";
import { USERS } from "../utils/data";
import { Link } from "react-router-dom";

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


function Users(){
    const [usersSorted,setUsersSorted]=useState<User[]>(USERS);
    const [alphabetOrder,setAlphabetOrder]=useState(1);
    //fonction flecher
    const sortBy=(field:string,value:string)=>{
        const result=usersSorted.sort((firstUser:User,secondUser:User)=>{
            const fieldInFirstUser=firstUser[field as keyof User] || "";
            const fieldInSecondUser=secondUser[field as keyof User] ||"";

            let order=1;
            if(value==="male" || value==="-1"){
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

     const sortByAlphabeticaly=()=>{
        const result=usersSorted.sort((firstUser:User,secondUser:User)=>{
            const fieldInFirstUser=firstUser.firstName;
            const fieldInSecondUser=secondUser.firstName;

            const order=alphabetOrder=== 1 ? -1 : 1;
            setAlphabetOrder(order);
            let sortResult=0;
            if(fieldInFirstUser > fieldInSecondUser){
               sortResult=1;
            }
            if(fieldInFirstUser < fieldInSecondUser){
                sortResult= -1;
            }
            return sortResult * alphabetOrder;
        });
        setUsersSorted([...result]);
    };

    

      const getUsersWithAssync=async ()=>{
        const response= await fetch('https://jsonplaceholder.typicode.com/users');
        const users= await response.json();
       setUsersSorted(users);
    };
    
    useEffect(()=>{
       getUsersWithAssync();
    },[]);

    return (
        <section >
            <div className="flex justify-end items-center tex-sm mb-2 gap-2">
                <span>Trier par...</span>
                <button type="button" className="border border-gray-200 bg-green-100 rounded-md py-1 px-2 text-sm" 
                onClick={()=>sortBy("gender","male")}>Hommes</button>
                 <button type="button" className="border border-gray-200 bg-blue-100 rounded-md py-1 px-2 text-sm" 
                onClick={()=>sortBy("gender","female")}>Femmes</button>
                <button type="button" className="border border-gray-200 bg-yellow-100 rounded-md py-1 px-2 text-sm" 
                onClick={()=>sortByAlphabeticaly()}>DE A - Z / Z - A</button>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
            {usersSorted.map(({id,firstName,lastName,email="Indisponible",phone,gender}:User)=>(
                <Link to={`/me/users/${id}`} className="text-base rounded-lg bg-gray-300 border  border-gray-800 p-1.5" key={id}>
                    <h3 className="text-lg">{gender} {firstName} {lastName}</h3>
                    <p>{email}</p>
                    <p>{phone}</p>
                </Link>
            ))}
            </div>
        </section>
    )
}

export default Users;