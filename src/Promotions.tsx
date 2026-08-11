import { useState } from "react";

function Promotions({
  couponsAll,
  setCouponsAll,
  total,
  setTotal,
  percentDiscount,
  setPercentDiscount,
}) {
  const [inputCode, setInputCode] = useState("");
  const [promotionCode, setPromotionCode] = useState("");
  const [messagePromotionApplied, setMessagePromotionApplied] = useState("~~~");

  function handleClick(): void {
    // check if the key is present
    const couponsAllMap = couponsAll.map((i) => {
      return i.code === inputCode;
    });
    if (couponsAllMap.includes(true)) {
      // pass the percentage to Total component
      const coupon = couponsAll.find((item) => item.code === inputCode);
      setPercentDiscount(coupon.value);

      // calculate the Total
      setTotal((newTotal) => {
        newTotal = newTotal - (newTotal / 100) * coupon.value;
        return newTotal;
      });

      // remove the coupon if present
      setCouponsAll((filtered) => {
        filtered = filtered.filter((i) => {
          return i.code !== inputCode;
        });
        return filtered;
      });

      // coupon valid outcome
      setPromotionCode(inputCode);
      setMessagePromotionApplied("Coupon applied");
    } else {
      // coupon not valid outcome
      setPromotionCode(inputCode);
      setMessagePromotionApplied("Coupon not valid");
      setPercentDiscount(0);
    }
  }

  return (
    <div
      style={{ border: "1px solid white", padding: "5px", marginTop: "30px" }}
    >
      <span style={{ color: "blue", fontSize: "1.5rem" }}>Promotions:</span>
      <p style={{ fontSize: "0.7rem" }}>
        <strong>{promotionCode}</strong> {messagePromotionApplied}
      </p>
      <input
        type="text"
        value={inputCode}
        onChange={(e) => {
          setInputCode(e.target.value);
        }}
      />
      <button onClick={handleClick}>apply</button>
    </div>
  );
}

export default Promotions;
