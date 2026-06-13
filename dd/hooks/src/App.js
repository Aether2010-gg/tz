// import { useState } from "react"

// function Counter() {
//   const [count, setCount] = useState(85);

//   function plus() {
//     setCount (count + 2)
//   }

//   function minus() {
//     setCount (count - 2)
//   }
  
//   function aa() {
//     setCount (count * 2)
//   }

//    function bb() {
//     setCount (count / 2)
//   }

//   return(
//     <div>
//       <h1>{count}</h1>
//       <button onClick={plus}>+</button>
//       <button onClick={minus}>-</button>
//       <button onClick={aa}>*</button>
//       <button onClick={bb}>/</button>
//     </div>
//   )

   
// }

// export default Counter;


// import { useState } from "react"

// function App() {
//   const [name, setName] = useState("азирет");

//   return(
//     <div>
//       <button onClick={() => setName("айзирек")}>{name}</button>
//     </div>
//   ) 
// }
// export default App;


// import { useState } from "react"

// function App() {
//   const [color, setColor] = useState("🩶");

//   return(
//     <div>
//       <button style={{backgroundColor: color}} onClick={() => setColor("❤️")}>{color}</button>
//     </div>
//   ) 
// }

// export default App;



// import { useState } from "react"

// function App() {
//     const [color, setColor] = useState("🩶");

//   const [count , setCount] = useState(0);

//   function plus() {
//     setCount (count + 1)
//   }

//   return(
//        <div>
//       <h1>{count}</h1>


//       <button style={{backgroundColor: color}} onClick={() => setColor("❤️"), plus}>{color}</button>
//       </div>
//   )
// }

// export default App;

// import { useEffect } from "react"

// function App() {
//   useEffect(() => {
//     alert("Привет, я использую useEffect!")
//   })

//   return (
//       <h1>My App</h1>
//   )
// }

// export default App;

// import { useEffect } from "react";

// function App() {
//   useEffect(() => {
//     alert("Коспонент появился")
//   }, []);

//   return (
//       <h1>home page</h1>
//   )
// }

// export default App;


// [] -один раз
// [count] -когда count изменится

// import {useState, useEffect} from "react";

// function Counter() {
//   const [count, setCount] = useState(0);

//   useEffect (() =>{
//     alert("count изменился", count)
//   }, [count]);

//   return(
//     <button onClick={() => setCount(count + 1)}>{count}</button>
//   )
// }

// export default Counter;


// import { useState, useEffect } from "react";

// function App() {
//   const [text, setText] = useState("");

//   useEffect(() => {
//     alert("Текст изменен", text);
//   }, [text]);

//   return (
//     <div>
//        <input type="text" placeholder="Ведите текст"
//         onChange={(e) => setText(e.target.value)} />
//     </div>
//   );
// }

// export default App;


// import { useState, useEffect } from "react";

// function Counter() {

//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("count  измененИлся", count);
//   }, [count]);

//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>+</button>
//       <button onClick={() => setCount(count - 1)}>-</button>
//       <button onClick={() => setCount(count / 3)}>/</button>
//       <button onClick={() => setCount(count * 3)}>*</button>
//     </div>
//   );
// }

// export default Counter;


// import { useRef } from "react";

// function App() {
//   const importRef = useRef();

//   const focus = () => {
//     inpotRef.current.focus();
//   };

//   return(
//     <div>
//       <input ref={importRef} />
//       <button onClick={focus}>Фокус</button>
//     </div>
//   )
// }

// export default App;

// import { useState} from "react";

// function App (){
//   const [dark, setDark] = useState(false);

//   return (
//     <div className={dark ? "dark" : "light"}>
//     <h1>{dark ? "пака" : "привет👋🏼"}</h1>
//     <button onClick={() => setDark(!dark)}>Сменить текст</button>
//     </div>
//   )
// }

// export default App;



// import Header from "./components/Header/Header";
// import Card from "./components/Card/Card";

// function App() {
//   return (
//     <div>
//       <Header/>
//       <Card/>
//     </div>
//   )
// }

// export default App;

import Button  from "@mui/material/Button";
import Input from "@mui/material/TextField";
import Switch from '@mui/material/Switch';
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Chip from '@mui/material/Chip';






const label = { slotProps: { input: { 'aria-label': 'Switch demo' } } };


function App() {
  return(
    <div>
      <Button variant="conteined">Кнопка Mui</Button>
      <Input label="Введите имя"/>
      <Switch {...label} defaultChecked />
      <Switch {...label} />
      <Switch {...label} disabled defaultChecked />
      <Switch {...label} disabled />

       <Stack spacing={1}>
      <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
      <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
    </Stack>


        <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField id="outlined-basic" label="Outlined" variant="outlined" />
      <TextField id="filled-basic" label="Filled" variant="filled" />
      <TextField id="standard-basic" label="Standard" variant="standard" />
    </Box>

    <Stack direction="row" spacing={1}>
      <Chip label="Chip Filled" />
      <Chip label="Chip Outlined" variant="outlined" />
    </Stack>
    </div>
  )
}
export default App;