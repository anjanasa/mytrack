import React from "react";

function Button({ value, setValue }) {
  return (
    <button 
      className="card-button" 
      onClick={() => setValue(value + 1)}
    >
      Click me {value}
    </button>
  );
}

export default Button;
