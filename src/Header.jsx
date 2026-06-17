const Header = ({ step, setStep }) => {
  const currentStep = step;
  let complateBar = "flex flex-col gap-1.5 items-center logo z-50";
  let active = "flex flex-col gap-1.5 items-center logoActive z-50";
  const progress = ["0%", "40%", "60%", "100%"];
  console.log(progress[step]);
  return (
    <>
      <div className="p-10 flex flex-col gap-10 items-center justify-center w-full mb-12.5">
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-2xl font-bold text-text-100">Multi-Step Form</h1>
          <p className="text-lg text-text-200">Complete all steps to finish</p>
        </div>

        <section className="relative flex justify-around gap-20 w-full">
          <div
            style={{ width: `${progress[currentStep]}` }}
            className={`absolute h-1.5 bg-bg-400 rounded-2xl left-0 top-1/4 -z-5`}
          ></div>
          <div className="flex flex-col gap-1.5 items-center z-50 logoActive">
            <div className="w-10 h-10 rounded-full flex flex-col gap-1.5 justify-center items-center ">
              {currentStep > 0 ? (
                <i className={"fa-solid fa-check"}></i>
              ) : (
                <i className={"fa-solid fa-user"}></i>
              )}
            </div>
            <p className="text-bg-300">Account</p>
          </div>

          <div className={currentStep >= 1 ? active : complateBar}>
            <div className="flex flex-col gap-1.5 items-center z-40 logoActive">
              <div className="w-10 h-10 rounded-full flex flex-col gap-1.5 justify-center items-center ">
                {currentStep >= 1 ? (
                  <i className="fas fa-check text-text-100"></i>
                ) : (
                  <i className={"fa-solid fa-id-card"}></i>
                )}
              </div>
              <p className="text-bg-300">Details</p>
            </div>
          </div>

          <div className={currentStep >= 2 ? active : complateBar}>
            <div className="flex flex-col gap-1.5 items-center z-40 logoActive">
              <div className="w-10 h-10 rounded-full flex flex-col gap-1.5 justify-center items-center ">
                {currentStep >= 2 ? (
                  <i className="fas fa-check text-text-100"></i>
                ) : (
                  <i className={"fa-solid fa-credit-card"}></i>
                )}
              </div>
              <p className="text-bg-300">Payment</p>
            </div>
          </div>

          <div className={currentStep >= 3 ? active : complateBar}>
            <div className="flex flex-col gap-1.5 items-center z-40 logoActive">
              <div className="w-10 h-10 rounded-full flex flex-col gap-1.5 justify-center items-center ">
                {currentStep >= 2 ? (
                  <i className="fas fa-check text-text-100"></i>
                ) : (
                  <i className={"fa-solid fa-check"}></i>
                )}
              </div>
              <p className="text-bg-300">Review</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
export default Header;
