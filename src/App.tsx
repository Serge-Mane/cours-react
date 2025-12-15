import Messages from "./components/Message"

function App() {
  return (
    <section>
      <Messages firstName="Serge" lastName="MANE" email="samsam@gmail.com"/>
      <Messages firstName="Sam" lastName="TECH" phone={770994312}/>
      <Messages firstName="dev" lastName="OPS"/>
    </section>
  )
}

export default App
