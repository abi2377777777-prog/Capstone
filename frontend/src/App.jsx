import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Resources from './pages/Resources';
import Assistant from './pages/Assistant';
import Admin from './pages/Admin';
import { useAuth } from './context/AuthContext';
export default function App() {
  const { user } = useAuth();
  return <Routes>
    <Route path="/login" element={user?<Navigate to={user.role==='admin'?'/admin':'/'}/>:<Login/>}/>
    <Route path="/register" element={user?<Navigate to="/"/>:<Register/>}/>
    <Route element={<ProtectedRoute/>}><Route element={<Layout/>}>
      <Route path="/" element={<Dashboard/>}/>
      <Route path="/tasks" element={<Tasks/>}/>
      <Route path="/resources" element={<Resources/>}/>
      <Route path="/assistant" element={<Assistant/>}/>
      <Route element={<ProtectedRoute roles={['admin']}/>}>
        <Route path="/admin" element={<Admin/>}/>
        <Route path="/admin/employees" element={<Admin/>}/>
        <Route path="/admin/tasks" element={<Admin/>}/>
      </Route>
    </Route></Route>
    <Route path="*" element={<Navigate to={user?(user.role==='admin'?'/admin':'/'):'/login'} replace/>}/>
  </Routes>;
}
