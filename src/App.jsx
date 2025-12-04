
import './App.css'
import Batsman from './Batsman';
import Counter from './Counter';

function App() {

  function handleClick(){
    alert("I am Clicked")
  }

  const handleClick3=()=>{

    alert("DONT CLICK MEE");

  }


  const handleAdd5=(num)=>{
        const newNum=num+5;
        alert(newNum);
  }
  

  return (
    <>
      
      <h1>Vite + React</h1>

      <Batsman></Batsman>

      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
      

      <button onClick={function handleClick2(){alert("why you clicked me?")}}>Click Me Again</button>
      
      <button onClick={handleClick3}>Click Me</button>
      
      <button onClick={()=>alert("no way you clicked me 4 times")}>Click Me 4</button>
      
      <button onClick={()=>handleAdd5(20)}>Click To Add 5 :)</button>
    </>
  )
}

export default App
