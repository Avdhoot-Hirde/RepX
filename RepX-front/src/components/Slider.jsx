import React, {useState} from 'react'
import Workout from '../pages/Workout'
import NutritionCalculator from '../pages/NutritionCalculator'
import NutritionSuggestor from '../pages/NutritionSuggestor'

export default function Slider({user}){
  const panels = [ {id:'w',label:'Workout', comp:<Workout/>}, {id:'c',label:'Nutrition Calc', comp:<NutritionCalculator/>}, {id:'s',label:'Suggestor', comp:<NutritionSuggestor/>} ]
  const [active, setActive] = useState(0)
  return (
    <div className="card">
      <div className="flex gap-2 mb-3">
        {panels.map((p,i)=>(<button key={p.id} className={`px-3 py-1 rounded ${active===i? 'bg-repx-accent text-black': 'bg-gray-800'}`} onClick={()=>setActive(i)}>{p.label}</button>))}
      </div>
      <div>{panels[active].comp}</div>
    </div>
  )
}
