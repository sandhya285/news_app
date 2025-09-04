import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import NavBar from './components/NavBar';
import News from './components/News';
import Newslist from './components/Newslist';
import { useState } from 'react';

function App() {
  const [categories,setCategories] = useState('general');
  return (
   <>
    <NavBar setCategories ={setCategories} />
    <News categories ={categories}/>
    <Newslist />
   </>
  )
}

export default App;

