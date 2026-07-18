import React from 'react'
import HomePage from './pages/HomePage'
import CreatePage from './pages/CreatePage'
import NoteDetailPage from './pages/NoteDetailPage'
import {Route, Routes} from "react-router"
import toast from 'react-hot-toast'
const App = () => {
  return (
    <div>
      
       <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#FFFF9D40_100%)]" />
        <Routes>
          <Route path="/" element ={<HomePage />}></Route>
          <Route path="/create" element ={<CreatePage></CreatePage>}></Route>
          <Route path="/note/:id" element ={<NoteDetailPage></NoteDetailPage>}></Route>
        </Routes>

    </div>
  )
}

export default App