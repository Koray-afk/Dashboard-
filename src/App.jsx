import './App.css'
import { ColorModeContext,useMode } from './theme'
import {CssBaseline,ThemeProvider} from "@mui/material"
import {Routes,Route} from 'react-router-dom'
import Topbar from "./Scenes/Global/Topbar"
import Sidebar from './Scenes/Global/Sidebar'
import Dashboard from './Scenes/Dashboard/Index'
import { useState } from 'react'
import Team from './Scenes/team'
import Invoices from './Scenes/invoices'
import Contacts from './Scenes/contacts'
import Bar from './Scenes/bar' 
import Form from './Scenes/form'
import Line from './Scenes/Line'
import Pie from './Scenes/Pie'
import FAQ from './Scenes/faq'
import Geography from './Scenes/geography'
import Calendar from './Scenes/Calendar'

function App() {
  const[theme,colorMode]=useMode()
  const [isSidebar, setIsSidebar] = useState(true);

  return ( 
   <ColorModeContext.Provider value={colorMode}>
    <ThemeProvider theme={theme}>
    <CssBaseline/>
    <div className='app'>
      <Sidebar isSidebar={isSidebar} />
      <main className='content'>
        <Topbar  setIsSidebar={setIsSidebar} />
        <Routes>
          <Route path='/' element={<Dashboard/>}/>
          <Route path='/team' element={<Team/>}/>
          <Route path='/invoices' element={<Invoices/>}/>
          <Route path='/contacts' element={<Contacts/>}/>
          <Route path='/bar' element={<Bar/>}/>
          <Route path='/form' element={<Form/>}/>
          <Route path='/line' element={<Line/>}/>
          <Route path='/pie' element={<Pie/>}/>
          <Route path='/geographt' element={<Geography/>}/>
          <Route path='/faq' element={<FAQ/>}/>
          <Route path='/calendar' element={<Calendar/>}/>
        </Routes>
      </main>
    </div>
    </ThemeProvider>
   </ColorModeContext.Provider>
  )
}

export default App
