import React from "react";
import "./CartInfo.css";
import CountUp from "react-countup";

export const CartInfo = React.memo(({ cart, addOneCucumber }) => {
  return (
    <div className="cart">
      <div className="cart__info info">
        <div className="info__img">
          <img src={cart.avatar} alt="" width="50" height="50" />
        </div>

        <div className="info__name-and-count">
          <h4 className="info__name">{cart.name}</h4>

          <p className="info__count">
            🥒 <CountUp start={0} end={cart.cucumbersCount} duration={0.7} />
          </p>
        </div>
      </div>

      <button className="cart__btn" onClick={() => addOneCucumber(cart.id)}>
        Add cucumber
      </button>
    </div>
  );
});
