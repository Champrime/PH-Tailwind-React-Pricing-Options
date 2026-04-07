import { Suspense } from "react";
import React from "react";
import DaisyNav from "./components/DaisyTemplates/DaisyNav";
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
      <main className="m-5 md:m-20 flex flex-col items-center">
        <h1 className="text-7xl font-bold p-5">Vite x React</h1>
        <Suspense fallback={<span className="loading loading-ball md"></span>}>
          <PricingOptions></PricingOptions>
        </Suspense>
      </main>
    </>
  )
}

export default App
