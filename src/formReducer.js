export const SET_CONTROLLED = "SET_CONTROLLED";
export const SET_UNCONTROLLED = "SET_UNCONTROLLED";


export const setControlled = (value) => ({ type: SET_CONTROLLED, payload: value });
export const setUncontrolled = (value) => ({ type: SET_UNCONTROLLED, payload: value });


const initialState = {
  controlledValue: "",
  uncontrolledValue: ""
};


function formReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CONTROLLED:
      return { ...state, controlledValue: action.payload };
    case SET_UNCONTROLLED:
      return { ...state, uncontrolledValue: action.payload };
    default:
      return state;
  }
}

export default formReducer;
