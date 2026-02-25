import './App.css'
import Home from './pages/Home';
import Test from './pages/teste';
import Comprar from './pages/Comprar';
import Intro from './components/Intro';
import Footer from './components/Footer';
import TestDrive from './pages/TestDrive';
import InforCarro from './pages/InforCart';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

export default function App() {
  
  return (
    <>
      <BrowserRouter>
      <Intro></Intro>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/test' element={<Test/>}/>
        <Route path='/infor/:id' element={<InforCarro/>}/>
        <Route path='compraCarro/:id' element={<Comprar/>}/>
        <Route path='/testeDrive' element={<TestDrive/>}/>
      </Routes>
     <Footer/> 
      </BrowserRouter>
    </>
  )
}