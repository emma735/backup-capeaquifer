import { h2 } from "framer-motion/client";
import React, {useState} from "react";

const Accordion = () => {

    const [activeIndex, setActiveIndex] = useState(null);

    const items = [

        {title: "Step 1", content: "Content for section 1"},
        {title: "Step 2", content: "Content for section 2"},
        {title: "Step 3", content: "Content for section 3"},
    ]
    const toggle = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    }
    return ( 
        <div>
            <h2>The Process</h2>
            {items.map((item,index) => (
                <div key={index}>
                    <div onClick={() => toggle(index)}>
                        {item.title}
                </div>
                {activeIndex === index && (
                    <div>{item.content}
                    </div>
                )}
        </div>
            ))}
            </div>
    )};
     
 
export default Accordion;

