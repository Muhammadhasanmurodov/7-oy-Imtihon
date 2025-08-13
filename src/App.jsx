import { useContext, useEffect, useState } from "react";
import cake from "../public/images/illustration-empty-cart.svg";
import buy from "../public/images/icon-add-to-cart.svg";
import { GlobalContext } from "./contexts/GlobalContext";

export default function App() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const { dispatch, cart, totalPrice } = useContext(GlobalContext);

  useEffect(() => {
    setLoading(true);
    fetch(`https://json-api.uz/api/project/dessertss/desserts`)
      .then((res) => {
        return res.json();
      })
      .then(({ data }) => {
        setData(data);
        console.log(data);
      })
      .catch((err) => {
        setError(
          "Serverda xatolik yuz berdi. Iltimos, keyinroq urinib ko‘ring."
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loader">
        <h1 className="loaderTitle">Loading...</h1>
      </div>
    );
  }

  return (
    <>
      <section className="mainSection">
        <h1 className="mainTitle">Desserts</h1>
        <div className="mainSection-container container">
          <div className="dataSection">
            {data.map(({ image, name, category, price }, index) => {
              const productId = index + 1;
              const itemInCart = cart.find((item) => item.id == productId);
              const amount = itemInCart ? itemInCart.amount : 0;
              return (
                <div className="card">
                  <div className="add">
                    <img className="cardImg" src={image.desktop} alt="Rasm" />
                    {amount > 0 ? (
                      <div className="amount-controls">
                        <button
                          className="dec"
                          onClick={() =>
                            dispatch({ type: "DECREASE", payload: productId })
                          }
                        >
                          -
                        </button>
                        <span>{amount}</span>
                        <button
                          className="inc"
                          onClick={() =>
                            dispatch({ type: "INCREASE", payload: productId })
                          }
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() =>
                          dispatch({
                            type: "ADD_TO_CART",
                            payload: { id: productId, name, price, amount: 1 },
                          })
                        }
                        className="btn-buy"
                      >
                        <img src={buy} alt="" />
                        <span>Add to Cart</span>
                      </button>
                    )}
                  </div>
                  <div className="cardContent">
                    <p className="category">{category}</p>
                    <h3 className="name">{name}</h3>
                    <span className="price">${price}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="boughtSection">
            <h2 className="cart-title">Your Cart ({cart.length})</h2>
            {cart.length === 0 ? (
              <div className="empty">
                <img src={cake} alt="Cake" className="cart-image" />
                <p className="cart-text">Your added items will appear here</p>
              </div>
            ) : (
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="item-info">
                      <p className="item-name">{item.name}</p>
                      <p className="item-amount-price">
                        <span className="numberX">{item.amount}x</span> @$
                        {item.price} = ${item.amount * item.price}
                      </p>
                    </div>
                    <button
                      className="delete-btn"
                      onClick={() =>
                        dispatch({ type: "DELETE", payload: item.id })
                      }
                    >
                      Delete
                    </button>
                  </div>
                ))}
                <hr />
                <div className="cart-total">
                  <span>Order Total</span>
                  <strong className="total-price-order">${totalPrice}</strong>
                </div>
                <button
                  onClick={() => setShowModal(true)}
                  className="confirmation"
                >
                  Confirm Order
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Order Confirmed </h2>
            <p>We hope you enjoy your food!</p>
            <div className="modal-cart-items">
              {cart.map((item) => (
                <div key={item.id} className="modal-item">
                  <span>{item.name}</span>
                  <div className="xqoshish">
                    <span className="x">{item.amount}x</span>
                    <span>${item.amount * item.price}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="modal-total">
              <strong>Total:</strong> ${totalPrice}
            </div>
            <button
              onClick={() => {
                dispatch({ type: "CLEAR" });
                localStorage.removeItem("cart");
                setShowModal(false);
              }}
              className="newOrder"
            >
              Start New Order
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="container">
          <div className="error-box">
            <div className="error-content">
              <div className="error-text">
                <strong className="error-title">Xatolik:</strong>
                <span id="error-message">{error}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
