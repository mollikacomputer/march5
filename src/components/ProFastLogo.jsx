import ProfastLogoImg from "../assets/logo.png";
const ProFastLogo = () => {
  return (
    <div className="flex ">
      <div>
        <img src={ProfastLogoImg} alt="profast logo" />
      </div>
      <div className="mt-6 -ml-4">
        <span>ProFast</span>
      </div>
    </div>
  );
};

export default ProFastLogo;
