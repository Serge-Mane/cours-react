type Props={
    firstName:string;
    lastName:string;
}
function Messages(props:Props){
    return(
        <p>Bonjour {props.firstName} {props.lastName}</p>
    )
}

export default Messages;