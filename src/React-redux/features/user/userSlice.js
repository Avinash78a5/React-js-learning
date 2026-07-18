import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';


const initialState = {
     loading:false,
     users:[],
     error :'',
}

//Generates pending, fulfilled and rejected action types
//internally it creates three action types : 'user/fetchUsers/pending', 'user/fetchUsers/fulfilled' and 'user/fetchUsers/rejected'
//fetchUsers is an action creator that returns a thunk that dispatches those three actions based on the promise returned by the payload creator
//internally it creates an fetcUsers object that has three properties : pending, fulfilled and rejected which are the three action types 
export const fetchUsers = createAsyncThunk('user/fetchUsers',() =>{
        return axios.get('https://jsonplaceholder.typicode.com/users')
        .then((response) =>(
            response.data
        ))
})



const userSlice = createSlice({
    name:'user',
    initialState,
    extraReducers:(builder) =>{
        builder.addCase(fetchUsers.pending,(state)=>{
            state.loading = true;
        })
        builder.addCase(fetchUsers.fulfilled,(state,action)=>{
            state.loading = false;
            state.users = action.payload;
            state.error = '';
        })
        builder.addCase(fetchUsers.rejected,(state,action)=>{
            state.loading = false;
            state.users = [];
            state.error = action.error.message;
        })
    }
})


export default userSlice.reducer;
