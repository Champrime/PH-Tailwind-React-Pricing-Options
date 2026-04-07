import { Suspense, use, useState } from "react";
import React from "react";
import DaisyNav from "./components/DaisyNav";
import NavBar from "./components/NavBar/NavBar";
import PricingOptions from "./components/PricingOptions/PricingOptions";
import "./App.css"

function App() {
  return (
    <>
      <header>
        <DaisyNav></DaisyNav>
        <NavBar></NavBar>
      </header>
      <main className="flex flex-col items-center">
        <h1 className="text-7xl underline">Vite x React</h1>
        <Suspense fallback={<span className="loading loading-ball md"></span>}>
          <PricingOptions></PricingOptions>
        </Suspense>
      </main>
    </>
  )
}

export default App
