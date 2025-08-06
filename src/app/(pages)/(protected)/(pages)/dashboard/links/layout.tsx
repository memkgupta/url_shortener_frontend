import { LinkContextProvider } from '@/context/LinkContext'
import React from 'react'

const LinkLayout = ({children}:{children:React.ReactNode}) => {
  return (
    <LinkContextProvider>
        {children}
    </LinkContextProvider>
  )
}

export default LinkLayout