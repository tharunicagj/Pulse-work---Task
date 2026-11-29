import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const allowedDomain = "https://jsonplaceholder.typicode.com"

const api = axios.create({
  baseURL: allowedDomain
})

api.interceptors.request.use((config) => {
  const url = new URL(config.url, config.baseURL)

  if (url.origin !== allowedDomain) {
    throw new Error("Request to unallowed domain")
  }

  return config
})

const Properties = () => {

  const [properties, setProperties] = useState([])
  const [name, setname] = useState("")
  const [location, setlocation] = useState("")

  const getproperties = async () => {
    try {
      const response = await api.get("/users")
      setProperties(response.data)
    } catch (error) {
      console.error("Error fetching properties:", error)
    }
  }

  // Add properties
  const addproperties = async () => {
    try {
      const response = await api.post("/users", {
        name: name,
        address: location
      })

      setProperties([...properties, response.data])
      setname("")
      setlocation("")

    } catch (error) {
      console.error("Error adding property:", error)
    }
  }

  // Update properties
  const updateProperties = async (id) => {
    try {
      const response = await api.put(`/users/${id}`, {
        name: name,
        address: location
      })

      setProperties(
        properties.map((property) =>
          property.id === id ? response.data : property
        )
      )

    } catch (error) {
      console.error("Error updating property:", error)
    }
  }

  return (
    <div>
      <h4>Properties Data</h4>
      <p>Welcome to RentEasy Properties page!</p>

      <button
        className="bg-orange-200 text-black"
        onClick={getproperties}
      >
        Get Properties
      </button>

      <br /><br />

      <input
        type="text"
        placeholder="Enter Property Name"
        value={name}
        onChange={(e) => setname(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Location"
        value={location}
        onChange={(e) => setlocation(e.target.value)}
      />

      <br /><br />

      <button
        className="bg-orange-200 text-black"
        onClick={addproperties}
      >
        Add Property
      </button>

      <br /><br />

      <ul>
        {properties.map((property) => (
          <li key={property.id}>
            {property.id} - {property.name} - {property.address}

            <br />

            <button
              onClick={() => {
                setname(property.name)
                setlocation(property.address || "")
              }}
            >
              Edit
            </button>

            <br />

            <button onClick={() => updateProperties(property.id)}>
              Update
            </button>

          </li>
        ))}
      </ul>

    </div>
  )
}

export default Properties