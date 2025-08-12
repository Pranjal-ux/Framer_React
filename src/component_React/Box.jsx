import {motion} from 'motion/react'
import React from 'react'


const Box = () => {
  return (
    <div >
        <motion.div
       drag
       whileDrag={{
        scale:0.8
       }}
       dragConstraints={{
        left:0,
        top:0,
        bottom:0
       }}
       dragDirectionLock='true'  
             animate = {{
              x:[0,800,800,0,0],
            y:[0,0,300,300,0],
          rotate:[0,360,-360,0]
          }}
          transition={{
            duration:3,
            delay:2,
            ease:'anticipate'
          }}
  className='h-[250PX] w-[250PX] border-2 rounded-lg bg-red-600'>
        </motion.div>
    </div>
  )
}
export default Box