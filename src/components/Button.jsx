import { useState } from 'react';

//State Props dan Hooks Sederhana
export default function Button() {
    const [likes, setLikes] = useState(0);
  
    function handleClick() {
      setLikes(likes + 1);
    }
  
    return <button onClick={handleClick}>Like ({likes})</button>;
}