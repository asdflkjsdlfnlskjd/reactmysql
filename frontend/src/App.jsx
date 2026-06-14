import {BrowserRouter as Router, Link, Route, Routes} from "react-router-dom";
import {ROUTES} from "./routes/routes.js";
import RegistrationIndex from "./pages/registration/Index.jsx";
const index = () => {
  return (
   <Router>
       <Routes>
         <Route path={ROUTES.REGISTRATION_INDEX} element={<RegistrationIndex/>} ></Route>
       </Routes>
   </Router>
  );
};

export default index;
