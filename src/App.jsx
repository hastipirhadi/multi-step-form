import { useState } from "react";
import Header from "./Header";
import Account from "./forms/Account";
import Details from "./forms/Details";
import Review from "./forms/Review";
import Payment from "./forms/Payment";
import Footer from "./forms/Footer";


function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(0);
  const forms = [<Account />, <Details />, <Payment />, <Review />];
  return (
    <>
      <Header step={step} setStep={setStep} />
      {forms[step]}
      <Footer step={step} setStep={setStep} />
    </>
  );
}
export default App;
