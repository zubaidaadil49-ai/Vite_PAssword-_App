
import './App.css'
import Navbar from './components/Navbar'
import Manger from './components/Manager'
import Footer from './components/Footer'

function App() {
 

  return (
    <>
    <Navbar/>
    <div className='min-h-[80vh]'>
   <Manger/>
   </div>
   <Footer/>
    </>
  )
}

export default App
