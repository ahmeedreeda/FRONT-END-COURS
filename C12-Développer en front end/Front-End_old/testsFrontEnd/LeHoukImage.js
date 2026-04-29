import React, {Suspense} from 'react'
import {useImage} from 'react-image'
 
//Multiple fallback images:
const myComponent = () => (
    <Img
      src={['https://www.example.com/foo.jpg', 'https://www.example.com/bar.jpg']}
    />
  )
function MyImageComponent() {
  const {src} = useImage({
    srcList: 'https://www.example.com/foo.jpg',
  })
 
  return <img src={src} />
}
 
export default function MyComponent() {
  return (
    <Suspense>
      <MyImageComponent />
    </Suspense>
  )
}