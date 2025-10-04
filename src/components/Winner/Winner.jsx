import "./Winner.css";

export const Winner = ({ addOneCucumber, cart }) => {
  return (
    <div className="winner">
      <div className="winner__img">
        <img src={cart.avatar} alt="" width="50" height="50" />
      </div>

      <div className="winner__name-and-count">
        <h4 className="winner__name">{cart.name}</h4>

        <p className="winner__count">
          The number of cucumbers eaten in a lifetime:🥒
          {cart.cucumbersCount}
        </p>
      </div>

      <button className="cart__btn" onClick={() => addOneCucumber(cart.id)}>
        Add cucumber
      </button>
    </div>
  );
};
