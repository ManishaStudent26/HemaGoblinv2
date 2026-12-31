import { useState } from 'react'
import './App.css'
import TestSignInPage from './pages/login.jsx'
import Dashboard from './pages/dashboard.jsx'
import { ConsentForm } from './assets/components/ConsentForm.jsx'
import { AuthProvider } from './Firebase/authContext.jsx'
import { useRoutes } from 'react-router'


export default function App() {
  const routesArray = [
    {
      path: "*",
      element: <TestSignInPage />,
    },
    {
      path: "/login",
      element: <TestSignInPage/>,
    },
    {
      path: "/dashboard",
      element: <Dashboard />,
    },
    {
      path:"/consent",
      element:<ConsentForm/>
    }
  ];
  let routesElement = useRoutes(routesArray);
  return (
    <AuthProvider>
      <div className="w-full h-screen flex flex-col">{routesElement}</div>
    </AuthProvider>
  );}