import { createSlice } from "@reduxjs/toolkit";


const productSlice=createSlice({
    name:'product',
    initialState:[],
    reducers:{
       addProduct:(state,action)=>{
        
        state.push(action.payload)
       } ,
       deleteProduct:(state,action)=>{
      return  state.filter(item=>item.id !=action.payload)
       },

       updateProduct: (state, action) => {
      const index = state.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }},
      
    }
})

export default productSlice;