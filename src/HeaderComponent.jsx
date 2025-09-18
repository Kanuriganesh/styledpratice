import React, { useEffect, useState } from 'react'
const HeaderComponent = ({gameOver,gameOverFunction,score}) => { 
    const [timer,setTimer] = useState(50) 
    useEffect(()=>{
      let timerId= setInterval(()=>{
          setTimer(prevState => {
               if(prevState > 0){
                     return prevState - 1;
               } 
               else{
                  clearInterval(timerId) 
                  return 0;
               }
          }) 
        },100)    
        return () =>  clearInterval(timerId)
    },[])   
    
    // 👉 Call parent gameOverFunction when timer becomes 0
  useEffect(() => {
    if (timer === 0) {
      gameOverFunction(true)
    }
  }, [timer, gameOverFunction])  

  return (    
    <header>  
            <h1>Score: {score} </h1>  
            <h1>{timer}</h1>
    </header>
  )
}
export default HeaderComponent