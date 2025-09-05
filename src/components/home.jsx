import {Link, useNavigate} from 'react-router-dom';

const Home = () => {
 const navigate = useNavigate();
 return (
    <>
      <button onClick={() =>{
        navigate('/dashboard', {state: 'Ali'});
      }}>Login</button>
       <h1> Home Page </h1>
       <Link to='/about'>about</Link> |
       <Link to='/courses'>courses</Link>
    </>  
  );
}

export default Home;