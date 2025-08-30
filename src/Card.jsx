import React, { useState } from "react";
import Button from "./Button";

function Card() {
  const [value, setValue] = useState(0);

  return (
    <div className="Card">
      <img className="Card-image" src="https://placehold.co/150" alt="" />
      <h2 className="Card-title">My Test Card</h2>
      <p className="Card-text">
        I made YouTube videos and I am perfect and skilled React designs
        and other React-based apps asdasd. <br />
        🔢 Button clicked: {value} times
      </p>
      <Button value={value} setValue={setValue} />
    </div>
  );
}

export default Card;
