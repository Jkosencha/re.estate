const PROPERTIES_KEY = 'properties'
const CONTACT_KEY = 'contact_messages'

const defaultProperties = [
  { id: 1, address: '123 Main St', price: 350000, bedrooms: 3, bathrooms: 2, type: 'For Sale' },
  { id: 2, address: '456 Elm St', price: 250000, bedrooms: 2, bathrooms: 1, type: 'For Sale' },
  { id: 3, address: '789 Oak St', price: 450000, bedrooms: 4, bathrooms: 3, type: 'For Sale' },
]

export function getProperties() {
  const stored = localStorage.getItem(PROPERTIES_KEY)
  if (!stored) {
    localStorage.setItem(PROPERTIES_KEY, JSON.stringify(defaultProperties))
    return defaultProperties
  }
  return JSON.parse(stored)
}

export function saveProperties(properties) {
  localStorage.setItem(PROPERTIES_KEY, JSON.stringify(properties))
}

export function fetchProperties() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(getProperties()), 500)
  })
}

export function saveContactMessage(message) {
  const messages = JSON.parse(localStorage.getItem(CONTACT_KEY) || '[]')
  messages.push({ ...message, id: Date.now(), date: new Date().toISOString() })
  localStorage.setItem(CONTACT_KEY, JSON.stringify(messages))
}