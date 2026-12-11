import { useState } from 'react'
import './App.css'
import './components/Welcome1.jsx'
import Welcome1 from './components/Welcome1.jsx'
import Login from "./components/Login.jsx"
import ImportantTask from './components/ImportantTask.jsx'
import RegistrationPage from './components/RegistrationPage.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <section id="center">
        <div>
          <h1>Welcome to Devops Lab</h1>
          <p>
            We are going to learn Linux, Git and GitHub with ReactJS App
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>
<section id="center">
  <Welcome1 />
</section>

<section >
  <Login />
</section>

<section >
  <RegistrationPage />
  <ImportantTask />
</section>

    </div>
  )
}

export default App
