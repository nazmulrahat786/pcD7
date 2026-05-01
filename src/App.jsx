
import axios from 'axios'
import './App.css'
import DaisyNav from './Compenents/DaisyNav'
import Navbar from './Compenents/Navbar'
import { Suspense, use } from 'react'
import Students from './Compenents/Students'
const StudentDatas = axios.get('studentDatas.json')


function App() {




  return (
    <>
<header>
  <Navbar></Navbar>
  {/* <DaisyNav></DaisyNav> */}
</header>
<main>

<Suspense fallback={'Loading...'}>
<Students StudentDatas={StudentDatas}></Students>
</Suspense>

</main>


    </>
  )
}

export default App
