import {BrowserRouter,Routes, Route, Link } from 'react-router'
import Home from './pages/Home'
const App = () => {
  
  return (
     <BrowserRouter>
         <Routes>
          <Route path='/home' element = {<Home/>}/>
         </Routes>
     </BrowserRouter>
  )
}

export default App