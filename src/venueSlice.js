// venueSlice.js
import { createSlice } from "@reduxjs/toolkit";

export const venueSlice = createSlice({
  name: "venue",
  initialState: [
    {
      img: "https://tse1.mm.bing.net/th/id/OIP.F1Tvlj4JMHyNHDBB6QjrFwHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
      name: "Conference Room (Capacity:15)",
      cost: 3500,
      quantity: 0,
    },
    {
      img: "https://www.coexcenter.com/wp-content/uploads/2018/11/venue-auditorium-1.jpg",
      name: "Auditorium Hall (Capacity:200)",
      cost: 5500,
      quantity: 0,
    },
    {
      img: "https://img.peerspace.com/image/upload/f_auto,q_auto,dpr_auto,w_3840/lp9rih0qri4gn1hixgwi",
      name: "Presentation Room (Capacity:50)",
      cost: 700,
      quantity: 0,
    },
    {
      img: "https://www.tagvenue.com/resize/28/1a/widen-1680-noupsize;46690-extra-large-meeting-room-room.jpg",
      name: "Large Meeting Room (Capacity:10)",
      cost: 900,
      quantity: 0,
    },
    {
      img: "https://d2rw3as29v290b.cloudfront.net/instances/1/uploads/images/photo/image/6207/transformed_d40511d7-c819-49da-9ccd-a77f6384b816.jpg?v=1458606978",
      name: "Small Meeting Room (Capacity:5)",
      cost: 1100,
      quantity: 0,
    },
  
  ],
  reducers: {
   
    incrementQuantity: (state, action) => {
      const { payload: index } = action;
      if (state[index]) {
        if (state[index].name === " Auditorium Hall (Capacity:200)" && state[index].quantity >= 3) {
          return;        }
        state[index].quantity++;
      }
    },
    decrementQuantity: (state, action) => {
      const { payload: index } = action;
      if (state[index] && state[index].quantity > 0) {
        state[index].quantity--;
      }
    },
  },
});

export const { incrementQuantity, decrementQuantity } = venueSlice.actions;
export default venueSlice.reducer;