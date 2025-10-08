import React, {useState, useEffect} from "react";
import "./CSS/StatsBoxes.css";

function UseCountUp(target, duration=200000){
    const [count, setCount] = useState(0);

    useEffect(()=>{
        let start = 0;
        const stepTime = 20;
        const steps = duration/stepTime;
        const increment = target/steps;

        const timer = setInterval(()=>{
            start += increment;
            if(start >= target){
                start = target;
                clearInterval(timer);
            }
            setCount(Math.floor(start));
        },stepTime);
        return()=>clearInterval(timer);
    },[target,duration]);
    return count;
}

function statsBoxes(){
    const students = UseCountUp(1000, 2000);
    const teachers = UseCountUp(1000, 2000);
    const alumini = UseCountUp(200, 2000);

    return(
        <div className="stats-container">
            <div className="stats-box">
                <h2>{students}</h2>
                <p>Students</p>
            </div>

            <div className="stats-box">
                <h2>{teachers}</h2>
                <p>Teachers</p>
            </div>

            <div className="stats-box">
                <h2>{alumini}</h2>
                <p>Alumini</p>
            </div>
        </div>
    );
}

export default statsBoxes;