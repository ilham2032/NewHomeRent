import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import About from './pages/About'
import Homes from './pages/Homes'
import Sponsors from './pages/Sponsors'
import SignUp from './user/SignUp'
import LogIN from './user/LogIN'
import LogIn from './admin/LogIn'

const App = () => {


  return (
    <>
    <Navbar/>

    <Routes>
      <Route path='/home' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/rents' element={<Homes/>}/>
      <Route path='/sponsors' element={<Sponsors/>}/>
      <Route path='/signup' element={<SignUp/>}/>
      <Route path='/login' element={<LogIN/>}/>
      <Route path='/admin' element={<LogIn/>}/>
    </Routes>
    </>
  )
}

export default App
