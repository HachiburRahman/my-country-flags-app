import React, { useState } from 'react';
import "./Country.css"

const Country = ({country,handleVisitedCountries,flagsHandle}) => {
    const [visited,setvisited]=useState(false);
    // console.log(country);
    const handleClick=()=>{
        // console.log("Btn clicked")

        if (visited)
        {
            setvisited(false)
        }
        else{
            setvisited(true);
        }
        
        // setvisited(!visited);
        handleVisitedCountries(country);
    }
    return (
        <div className={`border  ${visited && "visited"}`}>
            <p>Name :{country.name.common}</p>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <p>Population:{country.population.population}</p>
            <p>Area :{country.area.area} {country.area.area>300000?"Big Country":"SmallCountry"}</p>
            <button onClick={handleClick}>{visited?"Visited":"Not Visited"}</button>
            <button onClick={()=>{flagsHandle(country.flags.flags.png)}}>Add Visited Flags</button>
        </div>
    );
};

export default Country;