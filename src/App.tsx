import "./App.css";
import { useState } from "react";
import Total from "./Total";
import Promotions from "./Promotions";

function App() {
  const [couponsAll, setCouponsAll] = useState([
    { code: "abc", value: 20 },
    { code: "def", value: 30 },
    { code: "ghi", value: 40 },
  ]);
  const [total, setTotal] = useState(300);
  const [percentDiscount, setPercentDiscount] = useState(0);

  return (
    <>
      <Total
        couponsAll={couponsAll}
        total={total}
        percentDiscount={percentDiscount}
      />
      <Promotions
        couponsAll={couponsAll}
        setCouponsAll={setCouponsAll}
        total={total}
        setTotal={setTotal}
        percentDiscount={percentDiscount}
        setPercentDiscount={setPercentDiscount}
      />
    </>
  );
}

export default App;
