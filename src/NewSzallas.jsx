import axios from 'axios'
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function NewSzallas() {
  const navigate = useNavigate();

  function OnSubmitSzallas(event){
    event.preventDefault();
      
    const data = {
      name: document.getElementById('nev').value,
      hostname: document.getElementById('hostnev').value,
      location: document.getElementById('hely').value,
      price: document.getElementById('ar').value,
      minimum_nights: document.getElementById('minej').value
    }

    axios.post("https://nodejs.sulla.hu/data",data)
    .then(function(response){
      alert("Sikeres feltöltés!")
      navigate("/")
    })
    .catch(function(error){
      alert("Hiba történt!")
      console.error(error)
    })

  }
    
  

  return (
    <div>
      <form onSubmit={OnSubmitSzallas}>

        <div class="form-group">
          <label for="nev">Név</label>
          <input type="text" class="form-control" id="nev"/>
        </div>
        <div class="form-group">
          <label for="hostnev">Hoszt Név</label>
          <input type="text" class="form-control" id="hostnev"/>
        </div>
        <div class="form-group">
          <label for="hely">Hely</label>
          <input type="text" class="form-control" id="hely"/>
        </div>
        <div class="form-group">
          <label for="ar">Ár</label>
          <input type="number" class="form-control" id="ar"/>
        </div>
        <div class="form-group">
          <label for="minej">Min éjszaka</label>
          <input type="number" class="form-control" id="minej"/>
        </div>
        <button type="submit" class="btn btn-primary">Küldés</button>
      </form>
    </div>
  )
}
