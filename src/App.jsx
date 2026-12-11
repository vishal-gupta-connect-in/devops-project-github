import { useState } from 'react'
import './App.css'
import './components/Welcome1.jsx'
import Welcome1 from './components/Welcome1.jsx'
import Login from "./components/Login.jsx"
import Header from './components/Header';
function App() {
  const [count, setCount] = useState(0)
  const [isDark, setIsDark] = useState(true);

  return (
    <div>
      <Header isDark={isDark} setIsDark={setIsDark} />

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

    </div>
  )
}

export default App
