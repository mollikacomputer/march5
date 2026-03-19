import QuoteImg from "../../../assets/reviewQuote.png";
const TestMonialCard = ({ item }) => {
  const { name, role, image, review } = item;
  return (
    <>
      <div className=" bg-base-100 shadow-lg p-6 relative">
        {/* top quote */}
        <img src={QuoteImg} className="w-6 absolute top-4 left-4" />

        <p className="mt-6 text-gray-600">{review}</p>

        <div className="flex items-center gap-4 mt-8">
          <div className="avatar">
            <div className="w-12 rounded-full">
              <img src={image} />
            </div>
          </div>

          <div>
            <h3 className="font-bold">{name}</h3>
            <p className="text-sm text-gray-400">{role}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default TestMonialCard;
