import axios from 'axios'

const create = async (user) => {
  const response = await axios.post('/api/users', user)
  return response.data
}

export default { create }
