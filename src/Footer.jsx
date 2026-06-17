const Footer = ({ step, setStep }) => {
  const Button = () => {
    if (step < 3) {
      return (
        <button
          onClick={() => {
            setStep((prev) => prev + 1);
          }}
          className=" rounded-lg px-6 py-3 font-bold bg-bg-400 text-text-600 w-full"
        >
          Next
        </button>
      );
    } else {
      return (
        <button
          onClick={() => {
            alert("Form submitted successfully! 🎉");
            window.location.reload();
          }}
          className="rounded-lg px-6 py-3 font-bold bg-bg-400 text-text-600 w-full"
        >
          Submit
        </button>
      );
    }
  };

  return (
    <>
      <div className="flex gap-3 w-full mt-20">
        <button
          onClick={() => {
            setStep((prev) => (prev > 0 ? prev - 1 : 0));
          }}
          className="rounded-lg px-6 py-3 font-bold bg-bg-500 w-full text-text-700 "
        >
          Previous
        </button>

        <Button />
      </div>
    </>
  );
};
export default Footer;
