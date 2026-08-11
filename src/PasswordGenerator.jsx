
import React, { useCallback, useEffect, useState } from 'react'

const PasswordGenerator = () => {
    const [password, setPassword] = useState("");
    const [length, setLength] = useState(10);
    const [number, setNumber] = useState(false);
    const [character, setCharacter] = useState(false);

    const generatePassword = useCallback(() => {
        let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (setNumber) {
            str += "0123456789";
        }
        if (setCharacter) {
            str += "~!@#$%^&*()<>?:{}";
        }
        let pass = "";
        for (let i = 0; i < length; i++) {
            pass += str[Math.floor(Math.random() * str.length)];
        }
        setPassword(pass);
    }, [length, number, character]);

    useEffect(() => {
        generatePassword();
    }, [generatePassword]);
   


  return (
      <div className='container'>
          <h1>{ password}</h1>
          <div className='main'>
              <input type="range" min={5} max={50} value={length} onChange={(e)=>setLength(e.target.value)}/>
              <label>Length:({length })</label>
              <input type="checkbox" onChange={()=>setNumber(!number)}/>
              <label>Number</label>
              <input type="checkbox" onChange={()=>setCharacter(!character)}/>
              <label>Character</label>
      </div>
    </div>
  )
}

export default PasswordGenerator
