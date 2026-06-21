import {
BrowserRouter,
Routes,
Route
}
from "react-router-dom";
import Donate from "./pages/Donate";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import ProtectedRoute from "./components/ProtectedRoute";

function App(){

return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route
path="/"
element={<Home/>}
/>
<Route
path="/donate"
element={<Donate/>}
/>
<Route
path="/login"
element={<Login/>}
/>
<Route
path="/register"
element={<Register/>}
/>
<Route
path="/dashboard"
element={
<ProtectedRoute>
<Dashboard/>
</ProtectedRoute>
}
/>
<Route
path="/admin"
element={
<ProtectedRoute allowedRoles={["admin"]}>
<Admin/>
</ProtectedRoute>
}
/>

</Routes>

</BrowserRouter>

);

}

export default App;
