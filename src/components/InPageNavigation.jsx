  import React, { useEffect, useRef, useState } from 'react'
  import { Link } from 'react-router-dom';

  function InPageNavigation({teams,children}) {
    const [index,setIndex]  = useState(0);
    let tablineRef=useRef();
    let btnRef=useRef();

    function togglebtn(btn,i){
      let {offsetWidth,offsetLeft}=btn
      tablineRef.current.style.width=offsetWidth + "px"
      tablineRef.current.style.left=offsetLeft + "px"
      setIndex(i)                                                    
    }
    useEffect(() => {
      togglebtn(btnRef.current,0)
      
    },[])
    
    const childrenArray = React.Children.toArray(children);
    
    return (
        <div className='w-full max-w-full overflow-hidden' >
          <div className='bg-[#223577] w-full flex flex-wrap justify-between items-stretch relative'>
          {
                teams.length > 2 
                ? teams.map(({title, path},i)=>(   
                      <Link to={path} className='block flex-1 min-w-0'>
                        <button   
                          ref={i==0 ? btnRef : null}  
                          key={i} 
                            className={"w-full min-w-0 border-b-2 border-transparent px-3 py-3 text-sm font-bold transition-colors sm:px-4 sm:py-4 sm:text-base md:px-6 md:text-lg lg:text-xl " + 
                            ( index == i ? "text-[#fdfdfe] bg-gray-200/20" : "text-[#d1d5e3] hover:bg-gray-400/20")}  onClick={(e)=>togglebtn(e.currentTarget,i)}>
                            {title}
                        </button>
                    </Link>
                ))
                :
                teams.map((data,i)=>(   
                    <button   
                      ref={i==0 ? btnRef : null}  
                      key={i} 
                        className={"m-2 flex-1 min-w-[7rem] rounded-md bg-gray-300 px-3 py-2 text-sm sm:px-4 sm:py-3 sm:text-base " + ( index == i ? "text-black" : "text-gray-500")}  onClick={(e)=>togglebtn(e.currentTarget,i)}>
                        {data}
                    </button>
                ))
          }
            <hr ref={tablineRef} className='border-white border-2 absolute bottom-0 duration-300'/>
        </div> 
        { teams.length > 2 ? "":childrenArray[index]}    
      </div>
    )
  }

  export default InPageNavigation
