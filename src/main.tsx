import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// StrictMode は使わない．開発時の二重マウントで @react-three/fiber が WebGL を捨て，3D が真っ白になる
ReactDOM.createRoot(document.getElementById('root')!).render(<App />)
