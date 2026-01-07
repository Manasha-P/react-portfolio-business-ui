import React from 'react'

function Properties(props) {
  return (
    <div>
        <h3>Name:{props.Name}</h3>
         <h3>Dept:{props.department}</h3>
          <h3>CGPA:{props.CGPA}</h3>
          <h3>{props.CGPA>8?'Excellent':'Needs Improvement'}</h3>
    </div>
  )
}

export default Properties