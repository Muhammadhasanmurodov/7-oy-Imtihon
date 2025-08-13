import { useEffect, useState } from "react";
import cake from "../public/images/illustration-empty-cart.svg"

export default function App() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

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
        <div className="mainSection-container container">
          <div className="dataSection">
            {data.map(({ image, name, category, price }) => {
              return (
                <div className="card">
                  <div>
                    <img className="cardImg" src={image.desktop} alt="Rasm" />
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
            <h2 className="cart-title">Your Cart (0)</h2>
            <img src={cake} alt="Cake" className="cart-image" />
            <p className="cart-text">Your added items will appear here</p>
          </div>
        </div>
      </section>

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
