
import React, {useEffect, useState} from "react";

export default function Landing(){
  const [projects,setProjects] = useState([]);
  const [clients,setClients] = useState([]);

  useEffect(()=>{
    fetch("http://localhost:5000/api/projects").then(res=>res.json()).then(setProjects);
    fetch("http://localhost:5000/api/clients").then(res=>res.json()).then(setClients);
  },[]);

  return (
    <div>
      <h2>Our Projects</h2>
      {projects.map(p=><div key={p._id}>{p.name}</div>)}

      <h2>Happy Clients</h2>
      {clients.map(c=><div key={c._id}>{c.name}</div>)}
    </div>
  );
}
