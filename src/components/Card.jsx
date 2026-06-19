import React from 'react'

const Card = (props) => {
    console.log(props);
    
    return (
        <div className='card'>
            <div className="img-part"><img src= {props.img} alt="" /></div>
            <div className="text-part">{props.name}  </div>
            <div className="price-part">{props.price} </div>
            <div className="condition-part">{props.condition}</div>
            <div className="button-part"><button className='button'>Shop ↓</button></div>
        </div>
    )
}

export default Card

