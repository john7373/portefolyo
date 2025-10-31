import { useState } from 'react'
import Home from './assets/Pages/Home'

import './App.css'

function App() {
  const [page, setPage] = useState('accueil');
  const [userId, setUserId] = useState(null);

  const redirect = (destination, param = null) => {
    setPage(destination);
    if (param) setUserId(param);
  };
  return (
    <>
      <div style={{ maxWidth: '600px', margin: '20px auto', fontFamily: 'Arial' }}>
      <h2>🚀 Navigation entre pages</h2>
      <hr />
      
      {/* Afficher la bonne page selon l'état */}
      {page === 'accueil' && <Accueil redirect={redirect} />}

    </div>
    </>
  )
}

export default App
