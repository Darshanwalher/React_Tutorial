import { createSlice } from "@reduxjs/toolkit";

export const searchSlices = createSlice({
    name:'search',
    initialState:{
        query:'',
        activeTabs:'photos',
        results:[],
        loading:false,
        error:null
    },
    reducers:{
        setQuery(state,action){
            state.query = action.payload
        },
        setActiveTabs(state,action){
            state.activeTabs = action.payload
        },
        setResults(state,action){
            state.results = action.payload
            state.loading = false
        },
        setLoading(state){
            state.loading = true
            state.error = null 
        },
        setError(state,action){
            state.error = action.payload
            state.loading = false
        },
        clearResults(state){
            state.results = []
        }


    }
})

export const {setActiveTabs,setError,setLoading,setQuery,setResults,clearResults} = searchSlices.actions

export default searchSlices.reducer