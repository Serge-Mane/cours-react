type Props={
    firstName:string;
    lastName:string;
    email?:string;
    phone?: number
}
function Messages(props:Props){
    return(
        <>
        <p>Bonjour {props.firstName} {props.lastName}
        </p>
        <p>
            {props?.email && <span>{props.email}</span>}
        {props?.phone ? <span>{props.phone}</span> : null}
        
        </p>
        </>
    )
}

export default Messages;