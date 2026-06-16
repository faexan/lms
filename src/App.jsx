import Navbar from './navbar';
function Button({ handleClick, text = "Click Me", color = "Brown", fontSize = "12" }) {
  const buttonStyle = {
    color: color,
    fontSize: fontSize + 'px'
  };




  return (
    <button onClick={handleClick} style={buttonStyle}>{ text }</button>
  )
}




import './App.css'

function App() {

  const handleButtonClick = (url) => {
    window.location.href = url
  }

  return (
    <>
      <Navbar></Navbar>
      <Button handleClick={()=>handleButtonClick("https://www.google.com")} text="Click Me!" color="blue" fontSize={14}></Button>
      <Button handleClick={()=> handleButtonClick("https://music.youtube.com/search?q=another+love")} text="Don't Click Me!" color="Red" fontSize={29}></Button>
      <Button  color="yellow"></Button>
    </>
  )
}

export default App
