import React from 'react';
import { BadgeCheck } from 'lucide-react';

const PricingCard = ({pricing}) => {
    // console.log(pricing);
    const {id, name, currency, price, period, description, features} = pricing;
    // console.log(basic)
    return (
        <div id={id} className="w-full flex flex-col items-center rounded-xl bg-radial from-lime-300 from-40% to-lime-100 to-opacity-10 text-black p-4 m-5">
            <div className="w-full p-4 m-5 flex-nowrap whitespace-nowrap shrink-0">
            <h3 className="text-3xl">{name}</h3>
            <h4 className="flex flex-col items-center text-xl p-2"><span>{currency}{price}</span><span className="relative text-xl"><short className="text-xs absolute top-1 -left-5.5">{period === "Half Yearly" || period === "for 3 Months" ? "":"per"}</short> {period}</span></h4>
                {
                    /* console.log(pricing) */
                }
            </div>
            <div className="flex flex-col items-start h-full w-full p-1 md:p-2 m-2 md:m-4">
                <p className="p-8 pb-0">{description}</p>
                <div className="flex-1 p-2 m-4">
                    <p className="font-bold p-4 pb-1 m-2">{name} comes with</p>
                    <ul className="flex flex-col pb-4 mb-4">
                        {
                            features.map((f, index) => <li key={index} className="list-none p-1 m-1 flex gap-2"><BadgeCheck className="shrink-0"/> {f}</li> )
                        }
                    </ul>
                </div>
                <button className="btn btn-soft btn-success w-full">Subscribe</button>
            </div>
        </div>
    );
};

export default PricingCard;