import React from "react";
import './List.css';

//Display a List (Using JSX)

function List() {
    const fruits = [`🍎 Apple`, `🍌 Banana`, `🍒 Cherry`, `🥝 Kiwi` ,`🍓 Strawberry`,`🍍 Pineapple`];
    return (
        <div>
            <div className="container">
                <h1>★ fruits list ★</h1>
                <ul>
                    {fruits.map((fruit) => {
                        return <li>{fruit}</li>
                    })}

                </ul>
            </div>
        </div>
    )

}
export default List;