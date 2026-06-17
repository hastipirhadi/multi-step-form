const Header = ({ step, setStep }) => {
  const currentStep = step;
  let circle = "flex flex-col gap-1.5 items-center logo z-50";
  let active = "flex flex-col gap-1.5 items-center logo-active z-50";
  const progresbar = ["0%", "40%", "60%", "100%"];
  console.log(progresbar[currentStep]);
  return (
   
      <div className="flex flex-col gap-10 items-center w-full mb-12.5 bg-bg-100">
        <div className="flex flex-col gap-5 text-center">
          <h1 className="text-2xl font-bold text-text-100">Multi-Step Form</h1>
          <p className="text-lg text-text-200">Complete all steps to finish</p>
        </div>

        <section className="relative flex justify-around w-full bg-bg-100 ">
          <div
            style={{ width: `${progresbar[currentStep]}` }}
            className={`absolute h-1 bg-bg-400 rounded-2xl left-0 top-1/4 -z-5`}
          ></div>
          <div className="flex flex-col gap-1.5 items-center justify-center logo-active z-50">
            <div className="w-10 h-10 rounded-full flex flex-col gap-1.5 justify-center items-center ">
              {currentStep > 0 ? (
                <i className={"fa-solid fa-check"}></i>
              ) : (
                <i className={"fa-solid fa-user"}></i>
              )}
            </div>
            <p className="text-bg-300">Account</p>
          </div>

          <div className={currentStep >= 1 ? active : circle}>
            <div className="w-10 h-10 rounded-full flex flex-col gap-1.5 justify-center items-center ">
              {currentStep > 1 ? (
                <i className={"fa-solid fa-check"}></i>
              ) : (
                <i className={"fa-solid fa-id-card"}></i>
              )}
            </div>
            <p className="text-bg-300">Details</p>
          </div>

          <div className={currentStep >= 2 ? active : circle}>
            <div className="w-10 h-10 rounded-full flex flex-col gap-1.5 justify-center items-center ">
              {currentStep > 3 ? (
                <i className={"fa-solid fa-check"}></i>
              ) : (
                <i className={"fa-solid fa-credit-card"}></i>
              )}
            </div>
            <p className="text-bg-300">Payment</p>
          </div>
          <div className={currentStep >= 3 ? active : circle}>
            <div className="w-10 h-10 rounded-full flex flex-col gap-1.5 justify-center items-center ">
              <i className="fa-solid fa-check "></i>
            </div>
            <p className="text-bg-300">Review</p>
          </div>
        </section>
      </div>
    
  );
};
export default Header;
