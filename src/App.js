// import logo from './logo.svg';
import './App.css';
// import {BrowserRouter,Routes,Route,Link} from 'react-router-dom';
// import Home from './components/Home';
// import Clients from './components/Clients';
// import Portfolio from './components/Portfolio';
// import Products from './components/Products';
// import Service from './components/Service';
import Counter from './components/Counter';
import ToggleTheme from './components/ToggleTheme';
// import Properties from './components/Properties';
function App() {
  return (
    // <div>
    //  <BrowserRouter>
    //    <nav>
    //       <Link to='/'>Home</Link>
    //        <Link to='/Clients'>Clients</Link>
    //          <Link to='/portfolio'>Portfolio</Link>
    //          <Link to='/products'>Products</Link>
    //            <Link to='/service'>Service</Link>
             
    //   </nav>
    //    <Routes>
    //      <Route path='/' element={<Home/>}/>
    //       <Route path='/Clients' element={<Clients/>}/>
    //         <Route path='/Portfolio' element={<Portfolio/>}/>
    //           <Route path='/Products' element={<Products/>}/>
    //              <Route path='/Service' element={<Service/>}/>
    //   </Routes>
    // </BrowserRouter>
    <div>
      {/* <center>
    <Properties Name="Manasha" department="CSE" CGPA="7.9"/>
    <Properties Name="RatnaDeepa" department="ECE" CGPA="8.5"/>
   </center> */}
    <Counter/>
    <ToggleTheme/>
    </div>
    
  );
}

export default App;
