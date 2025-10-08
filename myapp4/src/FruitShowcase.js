import React,{useState, useEffect} from "react";
import './CSS/FruitShowCase.css';

function FruitShowcase(){
    const leftFruits = [
        { name:"Apple", image:"/images/apple.jpg" },
        { name:"Orange", image:"/images/orange.jpg" },
        { name:"Mango", image:"/images/mango.jpg" }
    ];

    const rightFruits = [
        {name:"PineApple", image:"/images/pineapple.jpg"},
        {name:"WoodApple", image:"/images/woodapple.jpg"},
        {name:"Banana", image:"/images/banana.jpg"}
    ];

    const allFruits = [...leftFruits, ...rightFruits]
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(()=>{
        const interval = setInterval(() => {
            setCurrentIndex((prev)=>(prev+1)% allFruits.length);
        }, 3000);
        return()=>clearInterval(interval);
    },[allFruits.length]);

    return(
        <div className = "container">
            <div className="side">
                {leftFruits.map((fruit,i)=>(
                    <div key={i}
                    className={`fruit ${allFruits[currentIndex].name === fruit.name ? "active":""}`}>
                        {fruit.name}
                    </div>
    
                ))}
            </div>
            
            <div className="image-box">
                <img src={allFruits[currentIndex].image}/>
            </div>

            <div className="side">
                {rightFruits.map((fruit,i)=>(
                    <div key={i}
                    className={`fruit ${allFruits[currentIndex].name === fruit.name ? "active":""}`}>
                        {fruit.name}
                    </div>
    
                ))}
            </div>
        </div>
    );
}

export default FruitShowcase;