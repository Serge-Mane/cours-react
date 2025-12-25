import { Link, Outlet } from "react-router-dom"

function Dashboard() {
  return (
    <section>
        <header>
          <Link className="text-2xl py-5 px-5 block "
           to={"/"}> Les Nouvelles Vies</Link>
        </header>
        <main className="container mx-auto">
            <Outlet />
        </main>
    </section>
  )
}

export default Dashboard