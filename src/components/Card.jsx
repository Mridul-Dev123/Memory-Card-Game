
 function Card({name,i, click, image})
 {


    return (
     <div className="Card" onClick={ ()=>click(i)} key={name}>
          <img className="pic" src={image}/>
          <div className="pok">{name}</div>
          
        



     </div>
    )
 }
 export default Card;