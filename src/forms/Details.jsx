const Details=()=>{
    return (
      <>
        <h2 className="text-[20px] font-semibold mb-6">Personal Details</h2>
        <form action="" className="flex flex-col gap-5 w-full">
          <section className="flex flex-col gap-2">
            <label htmlFor="" className="text-[14px] text-text-700">
              Full Name
            </label>
            <input
              type="text"
              name="Full_Name"
              className="border border-border w-full p-3 rounded-lg"
              placeholder="John Doe"
            />
          </section>
          <section className="flex flex-col gap-2">
            <label htmlFor="" className="text-[14px] text-text-700">
              Phone
            </label>
            <input
              type="text"
              name="Phone"
              className="border border-border w-full p-3 rounded-lg"
              placeholder="(555) 123-4567"
            />
          </section>
        </form>
      </>
    );
}

export default Details;