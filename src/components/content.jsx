import {useParams} from 'react-router-dom';

const Content = () => {
 // const params = useParams();
 // const id = params.id;
 const {id} = useParams();
 return ( 
   <>
     <h1>URL Param is {id} </h1>
   </>
  );
}

export default Content;