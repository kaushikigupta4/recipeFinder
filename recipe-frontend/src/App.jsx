import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";

import Favorites from "./pages/Favorites";
import ProtectedRoute from "./pages/ProtectedRoute";
import MyRecipes from "./pages/MyRecipes";
import {Toaster} from "react-hot-toast";

import ViewRecipeDetail from "./pages/ViewRecipeDetail";
function App() {
  // let name1 = "Kaushiki";
  // const role = "developer";
  // console.log(name1, role);

  // const greet = (user) => `hello ${user}`;
  // console.log(greet("world"));

  // const user = { name: "alex", age: 25 };
  // const { name, age } = user;
  // console.log(name, age);

  // const numbers = [1, 2, 3, 4, 5];
  // const doubled = numbers.map((n) => n * 2);
  // const evens = numbers.filter((n) => n % 2 == 0);
  // const total = numbers.reduce((acc, n) => acc + n, 0); // where 0 is initial acc value acc=0
  // console.log(doubled, evens, total);

  // async function getUsers() {
  //   const res = await fetch("https://fakestoreapi.com/users");
  //   const data = await res.json();
  //   console.log(data.map((u) => u.username));
  // }
  // getUsers();
  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Toaster position="top-center" reverseOrder={false} />
        <Header />
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="login" element={<Login />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route path="/recipe/:id" element={<ViewRecipeDetail />} />
           <Route path="/recipe/myrecipes" element={<MyRecipes />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/recipe/:id" element={<ViewRecipeDetail/>} />
        </Routes>
      </div>
    </>
  );
}

export default App;
