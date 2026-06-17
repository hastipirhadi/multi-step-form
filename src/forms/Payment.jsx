const Payment = () => {
  return (
    <>
      <h2 className="text-[20px] font-semibold mb-6">Payment Information</h2>
      <form action="" className="flex flex-col gap-5 w-full">
        <section className="flex flex-col gap-2">
          <label htmlFor="" className="text-[14px] text-text-700">
            Card Number
          </label>
          <input
            type="text"
            name="Card_Number
"
            className="border border-border w-full p-3 rounded-lg"
            placeholder="you@example.com"
          />
        </section>
        <section className="flex flex-col gap-2">
          <label htmlFor="" className="text-[14px] text-text-700">
            Expiry Date
          </label>
          <input
            type="text"
            name="Expiry_Date
"
            className="border border-border w-full p-3 rounded-lg"
            placeholder="Enter password"
          />
        </section>
      </form>
    </>
  );
};
export default Payment