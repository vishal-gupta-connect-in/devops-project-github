import { useState } from 'react'
import './App.css'
import './components/Welcome1.jsx'
import './components/AboutUs.jsx'
import Welcome1 from './components/Welcome1.jsx'
import Login from "./components/Login.jsx"

import Welcome14 from "./components/Welcome14.jsx";

import Welcome6 from './components/Welcome6.jsx'

import ImportantTask from './components/ImportantTask.jsx'
import RegistrationPage from './components/RegistrationPage.jsx'

import Header from './components/Header';
import AboutUs from "./components/AboutUs.jsx"
import Welcome3 from "./components/Welcome3.jsx"
import Welcome2 from './components/Welcome2.jsx'
import Welcome4 from './components/welcome4.jsx'
import AdminPage from './Pages/AdminPage/AdminPage.jsx'
import Welcome13 from './Pages/Welcome13/Welcome13.jsx'
// Siddharth
import Welcome8 from './components/Welcome8.jsx'
import Welcome9 from './components/Welcome9.jsx'
import Welcome21 from './components/Welcome21.jsx'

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
  <Welcome2/>
</section>

<section >
  <Login />
</section>
    <AdminPage/>
<section >
  <AboutUs />
</section>

<section>
  <Welcome3 />
</section>

<section >
  <RegistrationPage />
  <ImportantTask />
</section>

<section >
   <Welcome6 />
</section>

<section >
   <Welcome9 />
</section>


<section>
  <Welcome13 />
  </section>
{/* Welcome14 DevOps Banner */}
      <section>
        <Welcome14 />
      </section>
      
<section>
   <Welcome4 />
  <Welcome8 />
</section>

    <Welcome13 />

    <section> 
      <Welcome21/>
    </section>
    </div>
  );
}

export default App
