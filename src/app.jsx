import About from './components/about';
import Home from './components/home';
import {Route, Routes, Navigate} from 'react-router-dom';

const App = () => {
 return (
   <>
     <Routes>
       <Route path='/' element={<Home />} />
       <Route path='/about' element={<About />} />
       <Route path='/home' element={<Navigate replace to='/' />} />
     </Routes>
   </>
 );
}

export default App;