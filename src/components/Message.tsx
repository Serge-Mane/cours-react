type Props={
    firstName?:string;
    lastName?:string;
    email?:string;
    phone?: number
    texte:string;
}
function Messages(props:Props){
    return(
        <div className="message">
        <p>{props.texte} {props.firstName} {props.lastName}
        </p>
        <p>
            {props?.email && <span>{props.email}</span>}
        {props?.phone ? <span>{props.phone}</span> : null}
        
        </p>
        </div>
    )
}

export default Messages;