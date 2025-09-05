import React from 'react';
import ReactDOM from 'react-dom/client';
// import App from './app';
import Home from './components/home';
import About from './components/about';
import Courses from './components/courses';
import Tab1 from './components/tab1';
import Tab2 from './components/tab2';
import Content from './components/content'; 
import Dashboard from './components/dashboard';

import {BrowserRouter as Router, Route, Routes, Navigate} from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Router>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/home' element={<Navigate replace to='/'/>} />
      <Route path='/about' element={<About/>} />
      <Route path='/dashboard' element={<Dashboard/>} />
      <Route path='/courses' element={<Courses/>}>
        <Route path='tab1' element={<Tab1/>} >
          <Route path=':id' element={<Content/>} />
        </Route>
        <Route path='tab2' element={<Tab2/>} />
      </Route>
    </Routes>
  </Router>
); 