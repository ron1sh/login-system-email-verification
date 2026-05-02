import Signuppage from "./pages/signup";
import Confirmationpage from "./pages/confirmation";
import Loginpage from "./pages/login";
import { createBrowserRouter, RouterProvider  } from "react-router-dom";
import Welcomepage from "./pages/Welcomepage";

export default function App(){
  const router=createBrowserRouter([
    {index:true, element:<Signuppage />},
    {path:"/confirmation",element:<Confirmationpage /> },
    {path:"/login",element:<Loginpage />},
    {path:"/home",element:<Welcomepage />}
  ])
  return(
    <RouterProvider router={router} />
  )
}