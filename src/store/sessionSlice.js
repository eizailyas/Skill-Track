import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api/sessions'

export const fetchSessions = createAsyncThunk('sessions/fetchAll', async () => {
  const res = await axios.get(API_URL)
  return res.data
})

export const addSession = createAsyncThunk('sessions/add', async (sessionData) => {
  // duration ko number me convert kar rahe hain
  const dataToSend = {
    title: sessionData.title,
    duration: Number(sessionData.duration)
  }
  const res = await axios.post(API_URL, dataToSend)
  return res.data
})

const sessionSlice = createSlice({
  name: 'sessions',
  initialState: { items: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSessions.fulfilled, (state, action) => {
        state.items = action.payload
      })
      .addCase(addSession.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
  }
})

export default sessionSlice.reducer