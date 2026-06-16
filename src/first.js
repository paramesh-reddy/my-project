import react from 'react'

function Child(props) {
  console.log(props);
  return <h1>{props.name}</h1>;
}
const Child2 = (props)=>{
    console.log(props)
    return (
        <div>
            <h2>{props.name}</h2>
            <h3>age: {props.age}</h3>
        </div>
     
    )
}


function Parent() {
  return(

  <>
  <Child name="Paramesh" age={24} />
  <Child2 name='ravi' age= {30}/>
  </>
  )
}

export default Parent;