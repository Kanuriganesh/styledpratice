import React from 'react'
import "./index.css"
const ImageListComponent = ({each,checkingCorrectImage}) => { 
    const {
        id,
    imageUrl,
    thumbnailUrl,
    category,
    }= each
  return (
    <li>
            <img onClick={()=> checkingCorrectImage(id)} className='categoryImage' src={imageUrl} alt={thumbnailUrl}/>  

    </li>
  )
}

export default ImageListComponent