import "./Main.css";
import { useCallback, useEffect, useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { CartInfo } from "../CartInfo/CartInfo";
import { Winner } from "../Winner/Winner";

export const Main = () => {
  const [cartList, setCartList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const sortedList = useMemo(
    () =>
      [...cartList].sort((a, b) => {
        if (a.cucumbersCount !== b.cucumbersCount) {
          return b.cucumbersCount - a.cucumbersCount;
        }
        return b.name.length - a.name.length;
      }),
    [cartList]
  );

  const itemsPerPage = 10;
  const leader = sortedList[0];
  const withoutLeader = useMemo(() => sortedList.slice(1), [sortedList]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentUsers = useMemo(
    () => withoutLeader.slice(startIndex, endIndex),
    [withoutLeader, startIndex, endIndex]
  );
  const rest = currentUsers;

  console.log(cartList);

  useEffect(() => {
    const fetchCarts = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://randomuser.me/api/?results=100");
        if (!response.ok) {
          throw new Error(`${response.status}`);
        } else {
          const data = await response.json();
          setCartList(
            data.results.map((user) => ({
              name: `${user.name.first} ${user.name.last}`,
              cucumbersCount: user.dob.age,
              id: user.login.uuid,
              avatar: user.picture.thumbnail,
            }))
          );
        }
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };
    fetchCarts();
  }, []);

  const addOneCucumber = useCallback((userId) => {
    setCartList((prevList) =>
      prevList.map((user) => {
        if (user.id === userId) {
          const updated = { ...user, cucumbersCount: user.cucumbersCount + 1 };

          if (updated.cucumbersCount === 100) {
            confetti({
              particleCount: 200,
              angle: 60,
              spread: 120,
              origin: { x: 0, y: 0.8 },
            });
            confetti({
              particleCount: 200,
              angle: 120,
              spread: 120,
              origin: { x: 1, y: 0.8 },
            });
          }

          return updated;
        }
        return user;
      })
    );
  }, []);

  return (
    <main className="main">
      <div className="main__pagination">
        <button
          className={
            currentPage === 1 ? "btn btn--prev btn--disabled" : "btn btn--prev"
          }
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Prev Page
        </button>

        <button
          className="btn btn--next"
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={endIndex >= withoutLeader.length}
        >
          Next Page
        </button>
      </div>
      <p className="main__current-page">Current Page: {currentPage}</p>

      {loading ? (
        <span>Loading...</span>
      ) : (
        <div className="main__carts">
          <>
            {leader && (
              <Winner
                cart={leader}
                addOneCucumber={addOneCucumber}
                key={`leader-${currentPage}`}
              />
            )}

            {rest.map((cart) => (
              <CartInfo
                cart={cart}
                key={`${cart.id}-${currentPage}`}
                addOneCucumber={addOneCucumber}
              />
            ))}
          </>
        </div>
      )}
    </main>
  );
};
