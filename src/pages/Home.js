import react, {useContext} from 'react';
import { AppContext } from '../context/AppContext';

function Home() {
  const {state} = useContext(AppContext);
  return <div><h2>Welcome, {state.user}</h2></div>;
}

 export default Home;
