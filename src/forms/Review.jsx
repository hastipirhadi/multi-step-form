

const Review=()=>{
    return (
      <>
        <h2 className="text-[20px] font-semibold mb-6">Review & Confirm</h2>

        <div className="rounded-2xl bg-bg-100 p-10 flex flex-col gap-5 items-center">
          <p className="text-text-200">
            Please review your information before submitting.
          </p>
          <div className="rounded-full bg-bg-400 text-2xl flex justify-center items-center h-15 w-15">
            <i className="fa-solid fa-check text-text-600"></i>
          </div>
        </div>
      </>
    );
}
export default Review;