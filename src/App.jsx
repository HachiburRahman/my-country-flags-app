
import { Suspense } from 'react'
import './App.css'
import Countries from './Countries/Countries'
const fetchPromises=async()=>{
  const res=await fetch("https://openapi.programming-hero.com/api/all")
  const data =res.json();
  return data;
 }
function App() {
 
 
 const objPromises=fetchPromises();
  return (
    <>
      <h2>Here we go for new adventure</h2>
      <Suspense fallback={<p>Wait for country list....</p>}>
        <Countries objPromises={objPromises}></Countries>
      </Suspense>
    </>
  )
}

export default App
