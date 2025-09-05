import {Outlet, Link, NavLink} from 'react-router-dom';

const Courses = () => {
 return (
   <>
     <h1>Courses Page</h1>
     {/* <Link to='/courses/tab1'>tab1</Link> | 
     <Link to='/courses/tab2'>tab2</Link>  */}
     <NavLink style={({isActive})=>{ return {color: isActive ? 'red' : 'black'}}} 
      to='/courses/tab1'>tab1</NavLink>  |
     <NavLink style={({isActive})=>{ return {color: isActive ? 'red' : 'black'}}} 
       to='/courses/tab2'>tab2</NavLink>
     <Outlet />
   </>
  );
}
 
export default Courses;