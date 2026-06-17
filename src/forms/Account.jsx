const Account = () => {
  return (
    <>
      <h2 className="text-[20px] font-semibold mb-6">Create Account</h2>
      <form action="" className="flex flex-col gap-5 w-full">
        <section className="flex flex-col gap-2">
          <label htmlFor="" className="text-[14px] text-text-700">
            Email
          </label>
          <input
            type="text"
            name="Email"
            className="border border-border w-full p-3 rounded-lg"
            placeholder="you@example.com"
          />
        </section>
        <section className="flex flex-col gap-2">
          <label htmlFor="" className="text-[14px] text-text-700">
            Password
          </label>
          <input
            type="text"
            name="Password"
            className="border border-border w-full p-3 rounded-lg"
            placeholder="Enter password"
          />
        </section>
      </form>
    </>
  );
};
export default Account;
