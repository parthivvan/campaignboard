import axios from 'axios'
import { mockCampaigns } from '../data/mockCampaigns'

const api = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error.message)
    return Promise.reject(error)
  }
)

const isProd = import.meta.env.PROD
const localMockCampaigns = [...mockCampaigns]

export const campaignApi = {
  getAll: () => isProd ? Promise.resolve([...localMockCampaigns].sort((a, b) => a.priority - b.priority)) : api.get('/campaigns?_sort=priority&_order=asc'),
  getById: (id) => isProd ? Promise.resolve(localMockCampaigns.find((c) => c.id == id)) : api.get(`/campaigns/${id}`),
  create: (data) => isProd ? Promise.resolve({ ...data, id: Date.now() }) : api.post('/campaigns', data),
  update: (id, data) => isProd ? Promise.resolve({ id, ...data }) : api.patch(`/campaigns/${id}`, data),
  delete: (id) => isProd ? Promise.resolve(id) : api.delete(`/campaigns/${id}`)
}

export const audienceApi = {
  getAll: () => isProd ? Promise.resolve([
    { id: 1, name: 'All Customers', size: 120000 },
    { id: 2, name: 'Gold Members', size: 18500 },
    { id: 3, name: 'Premium Tier', size: 7200 },
    { id: 4, name: 'Birthday Segment', size: 3400 },
    { id: 5, name: 'Inactive Users', size: 25000 }
  ]) : api.get('/audiences')
}
