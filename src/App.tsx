import { Link } from "react-router-dom";



function App() {
  return (
    <>
    <div className="relative">
  <div className="absolute top-3 uppercase left-5 text-2xl  text-white">
    Les Nouvelles Vies
  </div>
</div>

 <section className="grid grid-cols-2 mx-auto">
    <div className="bg-blue-800 h-screen flex flex-column justify-center items-center">
      <Link className="text-2xl border rounded-md border-white-800 py-2 px-5 text-white" to={"/me/users"}>Les Users</Link>
    </div>
      <div className="flex flex-column justify-center items-center">
        <Link  className="text-2xl border rounded-md  border-blue-800 py-2 px-5 text-blue-800" to={"/me/demandes"}>Les Demandes</Link>
      </div>
</section>

    </>
  
  );
}

export default App
