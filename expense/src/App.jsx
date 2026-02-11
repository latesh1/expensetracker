import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'

import Login from './pages/Login/Login'
import Registration from './pages/Registation/Registration'
import Welcome from './pages/Welcome/Welcome'
import Newexpense from './pages/NewExpense/Newexpense'
import UpdateExpense from "./pages/UpdateExpense/UpdateExpense";
import ExpenseList from "./pages/ExpenseList/ExpenseList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/newexpense" element={<Newexpense />} />
        <Route path="/upddateexpense" element={<UpdateExpense />} />
        <Route path="/expenselist" element={<ExpenseList />} />
        <Route path="/welcome" element={<Welcome />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
