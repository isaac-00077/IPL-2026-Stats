import { useEffect, useState } from 'react';
import Home from "./components/Home";
import { Route, Routes } from 'react-router-dom';
import MatchDetail from './components/MatchDetails';
import Navbar from './components/Navbar';
import PointsTable from './components/PointsTable';
import News from './components/News';

function App() {
  return (
    <div className='min-h-screen w-full max-w-full bg-[#363840] px-2 py-2 sm:px-4 sm:py-4'>
      <Routes>
        <Route path="/" element={<Navbar/>}>
          <Route path="/" element={<Home/>}/>
          <Route path="/pointsTable" element={<PointsTable/>}/>
          <Route path="/news" element={<News/>}/> 
          <Route path="/matchDetail/:id/:team1Id/:team2Id" element={<MatchDetail/>}/>
        </Route>
      </Routes>
    </div>
  )      
}

export default App
  