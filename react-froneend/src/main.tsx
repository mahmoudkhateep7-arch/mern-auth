import { createRoot } from "react-dom/client"
import App from "./App"
import { BrowserRouter } from "react-router-dom"
import './index.css'
import { Provider } from 'react-redux'
import { store } from "./store"
let rootEl = document.querySelector('#root')
createRoot(rootEl!).render(
  <BrowserRouter>
    <Provider store={store}>
      <App></App>
    </Provider>
  </BrowserRouter>
)