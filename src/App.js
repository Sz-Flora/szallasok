import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ListSzallas from './ListSzallas';
import SingleSzallas from './SingleSzallas';
import NewSzallas from './NewSzallas';

function App() {
  return (
    <div className="App">
      
    <BrowserRouter>

    <Routes>

    <Route path="/" element={<ListSzallas/>}></Route>
    <Route path="/:id" element={<SingleSzallas/>}></Route>
    <Route path="/ujszallas" element={<NewSzallas/>}></Route>

    </Routes>
    
    </BrowserRouter>

    </div>
  );
}

export default App;
