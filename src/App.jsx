
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Menubar from './components/menubar/menubar.jsx'
import Dashboard from './pages/dashboard/dashboard.jsx'
import Explore from './pages/explore/explore.jsx'
import ManageCategories from './pages/manage-categories/manageCategories.jsx'
import ManageItems from './pages/manage-items/manageItems.jsx'
import ManageUsers from './pages/manage-users/manageUsers.jsx'

function App() {
  
  return (
    <>
      <Menubar />
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/manage-categories" element={<ManageCategories />} />
        <Route path="/manage-items" element={<ManageItems />} />
        <Route path="/manage-users" element={<ManageUsers />} />
      </Routes>   
    </>
  )
}

export default App
