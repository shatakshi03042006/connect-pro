
import { createRoot } from 'react-dom/client'
import './index.css'
import 'react-toastify/dist/ReactToastify.css'
import App from './App.jsx'
import Routes from './router/router.jsx'

createRoot(document.getElementById('root')).render(
    <Routes/>
)
