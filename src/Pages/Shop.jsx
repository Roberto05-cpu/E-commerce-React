import React from 'react'
import { Hero } from '../Components/Hero'
import Popular from '../Components/Popular'
import { Exclusive } from '../Components/Exclusive'
import NewCollection from '../Components/NewCollection'
import Suscribe from '../Components/Suscribe'

const Shop = () => {
  return (
    <div>
      <Hero />
      <Popular />
      <Exclusive />
      <NewCollection />
      <Suscribe />
    </div>
  )
}

export default Shop