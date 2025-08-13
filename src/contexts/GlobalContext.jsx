import { createContext, useEffect, useReducer } from "react";

export const GlobalContext = createContext();

const initialState = {
  cart: JSON.parse(localStorage.getItem("cart")) || [],
  totalPrice: 0,
  totalAmount: 0,
};

function reducer(state, action) {
  const { type, payload } = action;

  switch (type) {
    case "ADD_TO_CART":
      const exists = state.cart.find((item) => item.id === payload.id);
      if (exists) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === payload.id ? { ...item, amount: item.amount + 1 } : item
          ),
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, payload],
        };
      }
    case "DELETE":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== payload),
      };
    case "INCREASE":
      return {
        ...state,
        cart: state.cart.map((item) => {
          if (item.id == payload) {
            return { ...item, amount: item.amount + 1 };
          } else {
            return item;
          }
        }),
      };
    case "DECREASE":
      return {
        ...state,
        cart: state.cart
          .map((item) => {
            if (item.id == payload) {
              return { ...item, amount: item.amount - 1 };
            }
            return item;
          })
          .filter((item) => item.amount > 0),
      };
    case "TOTAL":
      const { totalAmount, totalPrice } = state.cart.reduce(
        (acc, curVal) => {
          const { amount, price } = curVal;
          const itemTotal = amount * price;
          acc.totalPrice += itemTotal;
          acc.totalAmount += amount;
          return acc;
        },
        { totalPrice: 0, totalAmount: 0 }
      );
      return {
        ...state,
        totalAmount,
        totalPrice,
      };
    case "CLEAR":
      return {
        cart: [],
        totalPrice: 0,
        totalAmount: 0,
      };
    default:
      return state;
  }
}

export function GlobalContextProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: "TOTAL" });
  }, [state.cart]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.cart));
  }, [state.cart]);

  return (
    <GlobalContext.Provider
      value={{
        ...state,
        dispatch,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
