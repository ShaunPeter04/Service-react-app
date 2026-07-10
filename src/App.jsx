import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddRequest from './components/AddRequest'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ViewServiceRequest from './components/ViewServiceRequest'
import SearchServiceRequest from './components/SearchServiceRequest'
import DeleteRequest from './components/DeleteRequest'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <BrowserRouter>

        <Routes>
          <Route path='/' element={<AddRequest />} />
          <Route path='/search' element={<SearchServiceRequest />} />
          <Route path='/view' element={<ViewServiceRequest />} />
          <Route path='delete' element={<DeleteRequest />} />


        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
