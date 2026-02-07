import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import UserLogin from "../pages/UserLogin";
import UserRegister from "../pages/UserRegister";
import PartnerRegister from "../pages/PartnerRegister";
import PartnerLogin from "../pages/PartnerLogin";
import Home from "../pages/general/home";
import Createfoodpartner from "../pages/food-partner/create_foodpartner";
import StoreProfile from "../pages/food-partner/profile";
import Saved from "../pages/food-partner/saved";
import RoleSelect from "../pages/general/dashboard";

function AppRoutes() {
    return (
      <>
        <Router>
            <Routes>
                <Route path="/user/register" element={<UserRegister />} />
                <Route path="/user/login" element={<UserLogin />} />
                <Route path="/foodpartner/register" element={<PartnerRegister />} />
                <Route path="/foodpartner/login" element={<PartnerLogin />} />
                <Route path="/home" element={<Home />} />
                <Route path="/" element={<RoleSelect />} />
                <Route path="/create-food" element={<Createfoodpartner />} />
                <Route path="/food-partner/:id" element={<StoreProfile />} />
                <Route path="/saved" element={<Saved />} />

            </Routes>
        </Router>
      </>
    ); 
    
}
export default AppRoutes;