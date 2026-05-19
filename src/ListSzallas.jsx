import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Card from './Card'
import { Link } from 'react-router-dom'

export default function ListSzallas() {

    const [szallasok, setSzallasok] = useState([])

    useEffect(() => {
      axios.get("https://nodejs.sulla.hu/data")
      .then(function(response){
        setSzallasok(response.data)
      })
      .catch(function(error){
        console.error(error)
      })    
    }, [])
    

  return (
    <div>
        <Link to="ujszallas"><button className='btn btn-success'>Új szállás</button></Link>
        <div className='row'>
        {
            szallasok.map(function(szallas){
                return <Card key={szallas.id} szallas={szallas}/>
            })
        }
    </div>
    </div>
  )
}
