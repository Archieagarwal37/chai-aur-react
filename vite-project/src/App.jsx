import Chai from "./chai"

function App() {
  const username = "chai aur code"

  return (
    <>
    <Chai/>
    <h1>Chai aur React {username}</h1> //yahan pr evaluated expression hi likhte hai bs 
    <p>test para</p>
    </>
  )
}

export default App
