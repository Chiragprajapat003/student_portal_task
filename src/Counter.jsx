import React, { useState } from 'react';

const Counter = () => {
    const [value, setValue] = useState(0);

    const increment = () => setValue(prev => prev + 1);
    const decrement = () => setValue(prev => (prev > 0 ? prev - 1 : 0));
    const reset = () => setValue(0);

    const counterClass = value === 0 ? 'counter-value zero' : 'counter-value positive';

    return (
        <div className="counter-container">
            <h1>Counter Page</h1>
            <div className={counterClass}>
                {value}
            </div>
            <div className="counter-buttons">
                <button onClick={increment} className="btn btn-increment">Increment</button>
                <button onClick={decrement} className="btn btn-decrement">Decrement</button>
                <button onClick={reset} className="btn btn-reset">Reset</button>
            </div>
        </div>
    );
};

export default Counter;
