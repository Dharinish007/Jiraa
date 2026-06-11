import {Route , Routes , Navigate, Link} from "react-router-dom"

import LoginPage from "./pages/LoginPage"
import RegistrationPage from "./pages/RegistrationPage"
import DashBoardPage from "./pages/DashBoardPage"

function App(){
    return(
      <>
      <nav>
        <Link to = "/login">Login👦</Link>
        { " | "}
        <Link to = "/registration">Regitration🖊️</Link>
        { " | "}
        <Link to = "/dashboard">DashBoard💻</Link>
        { " | "}
      </nav>
      
      <Routes>
      <Route path="/login" element = {<LoginPage />}/>
      

      <Route path="/registration" element = {<RegistrationPage />}/>
      

      <Route path="/dashboard" element = {<DashBoardPage />}/>
      

      <Route path="/" element = {<Navigate to ="/login" />} />
    

    </Routes>
      </>
    )
}

export default App;