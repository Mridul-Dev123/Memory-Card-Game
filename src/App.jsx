import { useState, useEffect } from 'react'
import './App.css'
import Card from './components/Card'
import rndPok from './assets/data'




function App() {
   const [Data,setData]=useState(null);
   const [currentScore, setCurrentScore]=useState(0);
   const [bestScore, setBestScore]=useState(0);
   function click(i)
   {
    if(Data[i].click)
    {
       if(currentScore>bestScore)setBestScore(currentScore);
       setCurrentScore(0);
       setData(Data.map(obj=>{
        return {...obj, click:false};
       }));
    }
    else {
      const newData = Data.map((obj, index) =>
      index === i ? { ...obj, click: true } : obj
    );
    setCurrentScore(currentScore + 1);
    setData(newData);
    }
   }
  useEffect(()=>{
   

    let d=Data;
    let n=d && d.length;
   for(let i = d&&(d.length - 1); i > 0; i--) {
    let k = Math.floor(Math.random() * (i + 1));
    [d[i], d[k]] = [d[k], d[i]];
}
    setData(d);

  },[ currentScore])
  useEffect(()=>{
    rndPok(12).
    then(e=>setData(e))
  },[])
   if(Data==null)return (
    <div>loading ...</div>
   )
  return (
    <> 
    <div>Current Score: {currentScore}</div>
    <div>Best Score: {bestScore}</div>
     <div className="displaygrid">
       {
        Data && Data.map((obj,i)=>
        <Card name={obj.name} i={i} click={click} image={obj.image} key={obj.name} />
        )
       }




     </div>
    </>
  )
}

export default App
