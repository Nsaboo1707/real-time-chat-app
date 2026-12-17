
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    messages: [],
    connected: false
};

const chatSlice = createSlice({

    name: "chat",

    initialState,

    reducers: {

        addMessage: (state, action) => {
            state.messages.push(action.payload);
        },

         setMessages: (state, action) => {
    state.messages = action.payload;
  },

        setConnectionStatus: (state, action) => {
            state.connected = action.payload;
        },

        clearMessages: (state) => {
            state.messages = [];
        }

    }

});

export const {
    addMessage,
    setMessages,
    setConnectionStatus,
    clearMessages
} = chatSlice.actions;

export default chatSlice.reducer;
