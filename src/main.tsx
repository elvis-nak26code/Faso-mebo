import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.tsx'

import Connection from './pages/connextion/index.tsx'
import TBDord from './pages/tableauDeBord/index.tsx'

import { BrowserRouter , Route , Routes} from 'react-router-dom'

// pages
import Global from './pages/tableauDeBord/globale/index.tsx'
import Projets from './pages/Projets/index.tsx'
import GestionMateriaux from './pages/gestionMateriaux/index.tsx'
import GestionEmployer from './pages/gestionEmployer/index.tsx'



createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter>
            <Routes>
                <Route path='/' element={<Connection/>}>
                    <Route path='/' element={<Global/>}/>
                    <Route path='projet' element={<Projets/>}/>
                    <Route path='materiaux' element={<GestionMateriaux/>}/>
                    <Route path='employer' element={<GestionEmployer/>}/>
                </Route>  
            </Routes>
      </BrowserRouter>
  </StrictMode>,
)
