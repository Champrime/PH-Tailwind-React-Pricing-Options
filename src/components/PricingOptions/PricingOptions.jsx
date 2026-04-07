import React from 'react';
import { Suspense, use } from "react";
import PricingCard from './PricingCard';

const pricingPromise = async() => {
    const xPromise = await fetch("./src/PricingOptions.json");
    return xPromise.json();
}
const xPromise = pricingPromise();

const PricingOptions = () => {
    const x = use(xPromise);
    // const pricing = x.map(({id, name, description, features, price}) => {
    //     return (<ul key={id}>
    //         <li>name: {name}</li>
    //         <li>desc: {description}</li>
    //         <li>features: {features}</li>
    //     </ul>)
    // })
    return (
        <div>
            <PricingCard pricing={x}></PricingCard>
        </div>
    );
};

export default PricingOptions;