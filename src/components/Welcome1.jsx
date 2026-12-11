import { useState } from 'react'
import '../stylesheets/Welcome1.css'

function Welcome1() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <section id="center">
        <div>
          <h1>This is Welcome1 JSX</h1>
          <p>
            Welcome1 JSX content
          </p>
        </div>
      </section>
    </div>
  )
}

export default Welcome1
