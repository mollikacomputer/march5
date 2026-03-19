import amazon from "../../assets/brands/amazon.png";
import casio from "../../assets/brands/casio.png";
import moonstar from "../../assets/brands/moonstar.png";
import randstad from "../../assets/brands/randstad.png";
import startPeople from "../../assets/brands/start-people1.png";
import start from "../../assets/brands/start.png";
import Marquee from "react-fast-marquee";
const logos = [amazon, casio, moonstar, randstad, startPeople, start];

const TrustedCompanySection = () => {
  return (
    <section className="py-16 bg-base-200">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-10">
          Trusted by thousands of companies
        </h2>

        <Marquee pauseOnHover={true} speed={50} gradient={false}>
          {logos.map((logo, index) => (
            <div key={index} className="mx-10">
              <img
                src={logo}
                alt="brand"
                className="h-12 w-auto grayscale hover:grayscale-0 transition"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default TrustedCompanySection;
