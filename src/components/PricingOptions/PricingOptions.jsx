import React from "react"
import { Suspense, use } from "react"
import PricingCard from "./PricingCard"
import { Divide } from "lucide-react"
import DaisyPricing from "../DaisyTemplates/DaisyPricing"

const pricingPromise = async () => {
  const xPromise = await fetch("./src/PricingOptions.json")
  return xPromise.json()
}
const xPromise = pricingPromise()

const PricingOptions = () => {
  const pricing = use(xPromise)
  let Array = []

  // const pricing = x.map(({id, name, description, features, price}) => {
  //     return (<ul key={id}>
  //         <li>name: {name}</li>
  //         <li>desc: {description}</li>
  //         <li>features: {features}</li>
  //     </ul>)
  // })

  pricing.forEach(p => {
    if (Array.length < p.features.length) {
      Array = p.features
    }
  })

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-4xl p-1 md:p-3 m-3 md:m-9">Get our premium packages</h2>
      <div className="grid md:grid-cols-3 gap-3 md:gap-9">
        {pricing.map(p => (
          <DaisyPricing key={p.id} pricing={p} newArray={Array}></DaisyPricing>
        ))}
        {/* {pricing.map(p => (
          <PricingCard key={p.id} pricing={p}>
            {console.log(p.id)}
          </PricingCard>
        ))} */}
      </div>
    </div>
  )
}

export default PricingOptions
