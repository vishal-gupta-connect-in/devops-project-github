import { useState } from 'react'
import '../stylesheets/Welcome6.css'



function Welcome6() {
  return (
    <div className="container">

      <h1>Welcome to AWS EC2</h1>

      <img
        src="https://cdn.simpleicons.org/amazonec2/FF9900"
        alt="AWS EC2"
        className="ec2-image"
      />

      <h2>What is AWS EC2?</h2>

      <p>
        AWS EC2 is a cloud computing service
        that provides virtual servers.
      </p>

      <h2>Features</h2>

      <ul>
        <li>Virtual Servers</li>
        <li>Scalability</li>
        <li>Security</li>
        <li>Flexible Pricing</li>
      </ul>

      <h2>Benefits</h2>

      <p>
        Easy server creation and application hosting.
      </p>

    </div>
  );
}

export default Welcome6;

