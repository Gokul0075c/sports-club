import React from 'react'
import Navbar from '../component/navbar'
import Card from '../component/card'
import Teams from '../component/teams'
import Footer from '../component/footer'
const home = () => {
  return (
    <div>
      <Navbar />
      <Card />
      <Teams />
      <Footer />
    </div>
  )
}

export default home
