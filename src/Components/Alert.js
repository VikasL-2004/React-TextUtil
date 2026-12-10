import React from 'react'

export default function Alert(props) {
  return (
    <>
    
  {  
   props.alert && <div className={`alert alert-${props.alert.type} alert-dismissible fade show`} role="alert">
          <strong>{props.alert.type}: {props.alert.message}</strong>


      
    </div>

  }
    </>
  )


}

//https://www.youtube.com/watch?v=0FPyw04EsLk
//https://www.youtube.com/watch?v=ubT9pGp6zCk
//https://www.youtube.com/watch?v=F3lbXS-hqGc
// The Crazy Villain Regains His Sanity
//https://www.youtube.com/watch?v=6ANrG9G420w
// A Grimoire Changed My Fate and I Picked Up a Grimoire and Became a Wizard