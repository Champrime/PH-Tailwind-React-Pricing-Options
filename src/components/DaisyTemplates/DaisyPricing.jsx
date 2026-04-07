// import { useState, useEffect } from "react"

const DaisyPricing = ({ pricing, newArray }) => {
  const { id, name, currency, price, period, features } = pricing
  const bigArray = newArray
  //   console.log(bigArray);
  //   console.log(bigArray.slice(features.length));
  //   console.log(Array.isArray(pricing.features))
  //   ;new Promise((resolve)=>(pricing.features.forEach(element => {
  //     // console.log(Object.keys(element).length);
  //     bigArray.length < element.length ? (bigArray = element) : console.log(bigArray);
  //     resolve();
  //   }))).then( ()=>{console.log(bigArray)} );
  // const bigArraySlice =
    let missedFeatures = [...features, ...bigArray.slice(features.length)]
    console.log(missedFeatures)
  return (
    <div id={id} className="card w-96 bg-base-100 shadow-sm">
      <div className="card-body w-full flex-nowrap whitespace-nowrap shrink-0">
        <div className="flex justify-between items-baseline-last gap-10">
          <h2 className="text-3xl font-bold">{name}</h2>
          <span className="text-xl">
            {currency}
            {price}.99 <code className="textarea-xs">{period === "Half yearly" || period === "for 3 Months" ? "":"per"} {period}</code>
          </span>
        </div>
        {
            features.length === bigArray.length &&
            <span className="badge badge-xs badge-info">Max Utilization</span> 
            ||
            "Professional".includes(name) && 
            <span className="badge badge-xs badge-accent">"Most Popular"</span>
        }
        <ul className="mt-6 flex flex-col gap-2 text-xs flex-1">
          {features.map((f, index) => (
            <li key={index}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4 me-2 inline-block text-success"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>
                {f}
              </span>
            </li>
          ))}
          {bigArray.slice(features.length).map((f, index) =>
            <li key={index+features.length} className="opacity-50">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4 me-2 inline-block text-base-content/50"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span className="line-through">{f}</span>
            </li>
          )}
        </ul>
        <div className="mt-6">
          <button className="btn btn-primary btn-block">Subscribe</button>
        </div>
      </div>
    </div>
  )
}

export default DaisyPricing

/*
 * ==================== EFFICIENCY IMPROVEMENTS ====================
 *
 * 1. UNUSED IMPORTS (line 1)
 *    - Remove `useState, useEffect` - they're not being used
 *    - Just use: import React from "react" (or nothing if React 17+)
 *
 * 2. UNNECESSARY VARIABLE RENAME (line 5)
 *    - `const bigArray = newArray` is pointless
 *    - Just use `newArray` directly, or rename prop: ({ pricing, bigArray })
 *
 * 3. UNUSED VARIABLE (line 15)
 *    - `missedFeatures` is defined but never used - remove it
 *
 * 4. DEBUG CODE LEFT IN (line 16)
 *    - Remove `console.log(missedFeatures)` before production
 *
 * 5. BAD TERNARY PATTERN (lines 27-31)
 *    - Instead of:
 *      {condition ? <element/> : (console.log(""))}
 *    - Use:
 *      {condition && <element/>}
 *
 * 6. USE STRICT EQUALITY (line 27)
 *    - Use `===` instead of `==`
 *    - features.length === bigArray.length
 *
 * 7. DUPLICATED SVG (lines 35-43 and 51-59)
 *    - Extract to a reusable component:
 *
 *    const CheckIcon = ({ className }) => (
 *      <svg xmlns="http://www.w3.org/2000/svg" className={`size-4 me-2 inline-block ${className}`}
 *        fill="none" viewBox="0 0 24 24" stroke="currentColor">
 *        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
 *      </svg>
 *    )
 *
 *    Then use: <CheckIcon className="text-success" />
 *              <CheckIcon className="text-base-content/50" />
 *
 * 8. CLEANER PERIOD CHECK (line 24)
 *    - Instead of: period === "Half yearly" || period === "for 3 Months"
 *    - Use: ["Half yearly", "for 3 Months"].includes(period)
 *
 * 9. REMOVE DEAD COMMENTED CODE (lines 6-14)
 *    - Old code clutters the file - delete it
 *
 * 10. COMBINE BOTH MAPS INTO ONE (lines 33-62)
 *     - You could use a single map with conditional styling:
 *
 *     {[...features, ...bigArray.slice(features.length)].map((f, index) => {
 *       const isMissed = index >= features.length
 *       return (
 *         <li key={index} className={isMissed ? "opacity-50" : ""}>
 *           <CheckIcon className={isMissed ? "text-base-content/50" : "text-success"} />
 *           <span className={isMissed ? "line-through" : ""}>{f}</span>
 *         </li>
 *       )
 *     })}
 *
 * ==================================================================
 */
