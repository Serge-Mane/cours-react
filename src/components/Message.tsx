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
        <p>{props.texte} 
        </p>
        </div>
    )
}

export default Messages;