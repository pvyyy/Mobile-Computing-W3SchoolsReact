import { createRoot } from 'react-dom/client'

const myElement = (
  <>
<h1>I Love JSX!</h1>

<h1>React is {5 + 5} times better with JSX</h1>

<h1 className="myclass">Hello World</h1>

<h1>Hi {/* Wonderful */} World</h1>


  </>
);

createRoot(document.getElementById('root')).render(
  myElement 
)