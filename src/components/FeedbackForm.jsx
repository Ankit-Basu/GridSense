import { useState } from 'react'

export default function FeedbackForm({ onSubmit, onCancel }) {
  const [rating, setRating] = useState(3)
  const [type, setType] = useState('maintenance')
  const [description, setDescription] = useState('')
  const [photo, setPhoto] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit?.({ rating, type, description, photo })
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: 16, borderRadius: 8 }}>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Rating</label>
          <input type="range" min="1" max="5" value={rating} onChange={e => setRating(Number(e.target.value))} />
        </div>
        <div>
          <label>Type</label>
          <select value={type} onChange={e => setType(e.target.value)}>
            <option value="maintenance">Maintenance</option>
            <option value="outage">Outage</option>
            <option value="noise">Noise</option>
          </select>
        </div>
        <div>
          <label>Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} />
        </div>
        <div>
          <label>Photo</label>
          <input type="file" accept="image/*" onChange={e => setPhoto(e.target.files?.[0] || null)} />
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <button type="submit">Submit</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  )
}