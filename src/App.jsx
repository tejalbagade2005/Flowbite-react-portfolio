
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import About from './components/About/About';
import Sidebar from './components/Sidebar/Sidebar';
import Admin from './components/Admin/Admin';
import Home from './components/Home/Home';



function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='skills' element={<Skills />} />
        <Route path='projects' element={<Projects/>} />
        <Route path='contact' element={<Contact/>} />
        <Route path='about' element={<About/>} />
        <Route path='Sidebar' element={<Sidebar/>} />
        <Route path='Admin' element={<Admin/>} />
        <Route path='home' element={<Home />} />

      

      </Routes>




      <Footer />

    </div>

  );
}

export default App;
