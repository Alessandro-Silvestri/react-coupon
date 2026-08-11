import { useRef } from "react";

function Total({ couponsAll, total, percentDiscount }) {
  // store the previous total
  const prevTotalRef = useRef(total);
  const previousTotal = prevTotalRef.current;

  return (
    <div style={{ border: "1px solid white", padding: "5px" }}>
      <span style={{ color: "blue", fontSize: "1.5rem" }}>Total:</span>{" "}
      <h2> £{total}</h2>
      <p style={{ textDecoration: "line-through", fontSize: "0.7rem" }}>
        {previousTotal === total ? null : "£" + previousTotal}
      </p>
      <p style={{ fontSize: "0.7rem" }}>{percentDiscount}% off</p>
    </div>
  );
}

export default Total;
