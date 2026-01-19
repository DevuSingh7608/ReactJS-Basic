import data from "../../data.json";
// list rendering

export default function Rendering() {
  return (
    <div>
      <h2>user list </h2>
      {
        data.map((user,index)=>(
            <div key={index}>
                <p>Name: {user.name}</p>
                <p>Age: {user.age}</p>
                <p>Address: {user.address}</p>
            </div>
        ))
      }
    </div>
  )
}
