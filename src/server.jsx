import { renderToString } from 'react-dom/server'
import { app } from './main.jsx'

export const render = () => renderToString(app)
