import React from 'react'
import Cakeview from './features/cake/Cakeview'
import Icecreamview from './features/iceCream/Icecreamview'
import Userview from './features/user/Userview'

const Layout = () => {
   return (
    <>
        <Cakeview />
        <Icecreamview />
        <Userview />
    </>
  )
}

export default Layout