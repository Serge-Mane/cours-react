import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Dashboard from "../PAGES/dashboard/Dashboard";
import Users from "../users/Users";
import Demandes from "../PAGES/demandes/Demandes";
import UserDetails from "../PAGES/users-details/UserDetails";
const routes = createBrowserRouter([
  {
    path: "/",
    children: [
      {
        index:true,
        element:<App/>
      },
      {
        path: "me",
        element: <Dashboard/>,
        children:[
          { path: "users",
          element: <Users/>
        },
        {
         path: "users/:userId",
          element: <UserDetails />
        },
        { path: "demandes",
          element: <Demandes/>
        },
        ],
        }
        ],
       
      },
    ],
);


export {routes};