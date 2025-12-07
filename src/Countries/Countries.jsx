import React, { use, useState } from 'react';
import Country from '../Country/Country';
import "./Countries.css"

const Countries = ({objPromises}) => {
   
    const[visitedCountries,setVisitedCountries]=useState([]);

    const [visitedFlags,setVisitedFlags]=useState([]);

    const flagsHandle=(flags)=>{
        const newVisitedFlags=[...visitedFlags,flags];
        setVisitedFlags(newVisitedFlags);
        // console.log("Flag btn clicked",flags);
    }

    const handleVisitedCountries=(country)=>{
        // console.log("Visited country clicked");
        const totalVisitedCountries=[...visitedCountries,country];
        setVisitedCountries(totalVisitedCountries);


        const isAlreadyVisited = visitedCountries.find(
        (item) => item.cca3 === country.cca3
    );

    if (isAlreadyVisited) {
        // REMOVE
        const filtered = visitedCountries.filter(
            (item) => item.cca3 !== country.cca3
        );
        setVisitedCountries(filtered);
    } else {
        // ADD
        const updated = [...visitedCountries, country];
        setVisitedCountries(updated);
    }
    }
    const promises=use(objPromises);
    const countries=promises.countries
    // console.log(countries);




    return (
        <div>
            <h3>Here Are The Country List</h3>
            <p>Visited Country:{visitedCountries.length}</p>
           <ol>
    {visitedCountries.map((country) => (
        <li key={country.cca3}>{country.name.common}</li>
    ))}
   <div >
     {
        visitedFlags.map((flags,index)=><img src={flags} key={index} className='flags'></img>)
    }
   </div>

</ol>

            <div className='card'>
                {
                countries.map(country=><Country country={country} key={country.cca3.cca3} handleVisitedCountries={handleVisitedCountries} flagsHandle={flagsHandle}></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;