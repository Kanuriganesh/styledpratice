import React from 'react'
import "./index.css"
const TabComponent = ({eachTab,currentTab,tabValueUpdation}) => { 
    const {tabId, displayText} = eachTab 
    console.log(currentTab)
  return (
    <li className='tabeConatinerItems'>
        <p onClick={()=> tabValueUpdation(tabId)} className={currentTab ? "specialCss":""}>{displayText}</p>   
    </li>
  )
}

export default TabComponent