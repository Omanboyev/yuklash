import { useState } from 'react';
import './App.css';


function App() {

  const [name, yangi_ism] = useState("Islom")

  const ozgartir = () => {
    yangi_ism("Kamoladdin")
  }
  const Kamoladdin = () => {
    yangi_ism("Muhlisa")
  }
  const [kamoladdin, ozgarishi] = useState([
    {nomi: "nexia" , rangi:"qora", yili:"2016", id:1},
    {nomi: "damas" , rangi:"oq", yili:"2017", id:2},
    {nomi: "matiz" , rangi:"sariq", yili:"2015", id:3}

  ])
  return (
    <div className="App">

      <div className="content">
        <h1>Restoranimizga Xush Kelibsiz {name}</h1>
        <button onClick={ozgartir}>Kamoladdin</button>
        <button onClick={Kamoladdin}>MU</button>
        <h2>Taomlar Menusi</h2>

        {kamoladdin.map((event)=>{
          return(
            <h1>{event.nomi}</h1>
          )
        })}
      </div>
    </div>
  );
}

export default App;
