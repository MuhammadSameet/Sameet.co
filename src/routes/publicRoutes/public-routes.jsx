import Login from "../../pages/login/login";
import SignUp from "../../pages/sign-up/signup";
import { Route, Routes} from "react-router"

const PublicRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
    </Routes>
  );
};

export default PublicRoutes;