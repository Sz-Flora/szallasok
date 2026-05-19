import React from 'react'
import { Link } from 'react-router-dom'

export default function Card({ szallas }) {
    return (
            
                <div class="card" style={{width: "18rem"}}>
                    <div class="card-body">
                        <Link to={`/`+szallas.id}>
                        <h5 class="card-title">{szallas.name}</h5>
                        <p class="card-text">{szallas.hostname}</p>
                        <p class="card-text">{szallas.location}</p>
                        <p class="card-text">{szallas.price}</p>
                        <p class="card-text">{szallas.minimum_nights}</p>
                        </Link>
                    </div>
            </div>
            
    )
}
