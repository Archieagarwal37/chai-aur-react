import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {jsx as _jsx} from "react/jsx-runtime.js"
import App from './App.jsx'

function MyApp(){
    return(
        <div>
            <h1>Custom App | chai</h1>
        </div>
    )
}

// const ReactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google/com',
//         target: '_blank'
//     },
//     children: 'Click me to visit google'
// }

const anotherElement = (
    <a href="https://google.com" target='_blank'>Visit google</a>
)

const anotheruser = "chai aur react"

const ReactElement = React.createElement(
   'a',
   {href: 'https://google.com', target: '_blank'},
   'Click me to visit Google',
   anotheruser
)

createRoot(document.getElementById('root')).render(

    reactElement
  
)
