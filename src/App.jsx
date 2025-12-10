import {BrowserRouter} from "react-router"
import Navbar from "./component/navbar/navbar"
import RoutesComponent from "./routes/routes/routes"
import Footer from "../src/component/footer/footer"

// MDB bootstrap integrate
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import "@fortawesome/fontawesome-free/css/all.min.css";

const App = () => {

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <RoutesComponent/>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
