import React, { useRef, useState } from 'react'


const App = () => {
    const [res, setRes] = useState("");
    const relationship = ["Siblings", "Friends", "Love", "Affection", "Marriage", "Enemy"]

    const input1 = useRef(null);
    const input2 = useRef(null);

    function handleClick() {
        const str1 = input1.current.value;
        const str2 = input2.current.value;

        if (!str1.trim() || !str2.trim()) {
            setRes("Please Enter valid input");
            return;
        }

        let map = new Map();
        for (let i = 0; i < Math.max(str1.length, str2.length); i++) {
            if (i < str1.length) map.set(str1[i], (map.get(str1[i]) || 0) + 1);
            if (i < str2.length) map.set(str2[i], (map.get(str2[i]) || 0) - 1);
        }

        let count = 0;
        for (let [key, value] of map) {
            count+=Math.abs(value);
        }
        const index = count % 6;
        setRes(relationship[index]);
    }

    function handleClear() {
        input1.current.value = "";
        input2.current.value = "";
        setRes("");
    }
    return (
        <div>
            <div id="main">
                <input ref={input1} data-testid="input1" name="name1" />
                <input ref={input2} data-testid="input2" name="name2" />
                <button data-testid="calculate_relationship" name="calculate_relationship" onClick={handleClick}>Calculate </button>
                <button data-testid="clear" name="clear" onClick={handleClear}>clear</button>
            </div>
            <div>
                <h3 data-testid="answer">{res}</h3>
            </div>
        </div>
    )
}

export default App
