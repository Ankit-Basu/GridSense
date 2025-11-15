// src/services/api.js
import mockPositions from '../mocks/positions.json'

export async function getPositions(){
  try {
    const res = await fetch(`${process.env.REACT_APP_API_URL || '/api'}/positions`)
    if(!res.ok) throw new Error('no backend')
    return await res.json()
  } catch(e){
    return mockPositions
  }
}