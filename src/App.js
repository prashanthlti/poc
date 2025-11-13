import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Router from './routes/router';

function App() {
  return (
     <>
     <Header></Header>
     <Router></Router>
     <Footer></Footer>
     </>
  );
}

export default App;
