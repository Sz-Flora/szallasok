import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export default function SingleSzallas() {

    const [szallas, setSzallas] = useState([])
    const {id} = useParams({})

    useEffect(() => {
      axios.get("https://nodejs.sulla.hu/data/"+id)
      .then(function(response){
        setSzallas(response.data)
      })
      .catch(function(error){
        console.error(error)
      })    
    }, [])

    return (
        <div>
            <div class="card" style={{ width: "18rem" }}>
                <div class="card-body">
                    <h5 class="card-title">{szallas.name}</h5>
                    <p class="card-text">{szallas.hostname}</p>
                    <p class="card-text">{szallas.location}</p>
                    <p class="card-text">{szallas.price}</p>
                    <p class="card-text">{szallas.minimum_nights}</p>
                    <Link to="/"><i class="bi bi-arrow-left"></i></Link>
                </div>
            </div></div>
    )
}
