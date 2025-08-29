import carLuxury from "./Image/luxuryinside.webp";
import heritageImg from "./Image/heritage.avif";
import lifestyle1 from "./Image/lifestyle1.webp";
import lifestyle2 from "./Image/lifestyle2.jpg";
import lifestyle3 from "./Image/lifestyle3.avif";
import lifestyle4 from "./Image/lifestyle4.webp";
import logo from "./Image/rrlogo.png";
import frolls1 from './Image/frolls1.webp'
import frolls2 from './Image/frolls2.webp'
import frolls3 from './Image/frolls3.webp'
import sampleVideo from "./video/rollsVid.mp4"; 
import sampleVideo2 from "./video/rollsVid2.mp4"; 


// ---------------------- Section 1 ----------------------
function HeritageSection() {
  return (
    <section className="w-full bg-white text-black flex flex-col md:flex-row items-center px-6 sm:px-10 lg:px-20 py-12 md:py-20">
      <div className="md:w-1/2 p-4 sm:p-6">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-widest mb-4 sm:mb-6">
          CRAFTED TO PERFECTION
        </h2>
        <p className="text-base sm:text-lg lg:text-[20px] text-gray-700 leading-relaxed">
          Rolls-Royce is not manufactured, it is{" "}
          <span className="font-semibold">hand-crafted</span> by artisans.
          Each detail, stitch, and polish is handled with unmatched precision,
          echoing a century of luxury and innovation.
        </p>
      </div>
      <div className="md:w-1/2 overflow-hidden rounded-xl shadow-lg mt-8 md:mt-0">
        <img
          src={heritageImg}
          alt="Rolls Royce Craftsmanship"
          className="w-full h-auto object-cover transition-transform duration-500 ease-in-out hover:scale-105"
        />
      </div>
    </section>
  );
}

// ---------------------- Section 2 ----------------------
function PerformanceSection() {
  return (
    <section className="w-full bg-black text-white text-center px-6 sm:px-10 lg:px-20 py-16 sm:py-20 lg:py-24">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-thin tracking-[0.2em] sm:tracking-[0.3em] mb-10 sm:mb-12">
        PERFORMANCE REDEFINED
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 max-w-5xl mx-auto">
        <div>
          <h3 className="text-4xl sm:text-5xl font-light">4.4s</h3>
          <p className="mt-2 text-gray-400 text-sm sm:text-base">
            0-100 km/h Acceleration
          </p>
        </div>
        <div>
          <h3 className="text-4xl sm:text-5xl font-light">563 hp</h3>
          <p className="mt-2 text-gray-400 text-sm sm:text-base">
            Twin Turbo V12 Engine
          </p>
        </div>
        <div>
          <h3 className="text-4xl sm:text-5xl font-light">250 km/h</h3>
          <p className="mt-2 text-gray-400 text-sm sm:text-base">
            Electronically Limited Speed
          </p>
        </div>
      </div>
    </section>
  );
}


const PerformanceSectionVideo = () => {
  return (
    <section className="w-full bg-white py-12 px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between">
      
      {/* Left Content */}
      <div className="lg:w-1/2 w-full mb-8 lg:mb-0">
        <h2 className="text-3xl lg:text-5xl font-light tracking-wide text-gray-900 leading-snug">
          BOLDER IN <br /> PERFORMANCE
        </h2>
        <p className="mt-6 text-gray-600 text-base lg:text-lg leading-relaxed">
          Experience the responsiveness of dynamic handling. Wherever desire takes you, 
          revel in peerless capability and finesse.
        </p>
      </div>

      {/* Right Video */}
      <div className="lg:w-1/2 w-full flex justify-center">
        <video 
          src={sampleVideo} 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-auto rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
};


const PerformanceSectionVideo2 = () => {
  return (
    <section className="w-full gap-2 bg-white py-12 px-6  flex flex-col lg:flex-row items-center justify-between">
      
      {/* Left video */}

      <div className="lg:w-[58rem] w-full flex justify-center">
        <video 
          src={sampleVideo2} 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-auto rounded-xl shadow-lg"
        />
      </div>

       {/* Right content */}

       <div className="lg:w-[58rem] lg:px-16 w-full mb-8 lg:mb-0">
        <h2 className="text-3xl lg:text-5xl font-light tracking-wide text-gray-900 leading-snug">
          Black Badge Ghost<br /> Ekleipsis
        </h2>
        <p className="mt-6 text-gray-600 text-base lg:text-lg leading-relaxed">
        A bold expression of luxury in motion. Within its influence, feel an impulse for exhilaration.
        </p>
      </div>

    </section>
  );
};

// ---------------------- Section 3 ----------------------
function LifestyleGallery() {
  const lifestyleImgs = [lifestyle1, lifestyle2, lifestyle3, lifestyle4];

  return (
    <section className="w-full bg-gray-100 px-4 sm:px-6 lg:px-20 py-12 sm:py-16 lg:py-20">
      <h2 className="text-center text-3xl sm:text-4xl lg:text-5xl font-light tracking-widest mb-8 sm:mb-12 text-gray-900 max-h-1/5">
        THE LIFESTYLE OF LUXURY
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6  max-w-6xl mx-auto">
        {lifestyleImgs.map((img, idx) => (
          <div
            key={idx}
            className="rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            <img
              src={img}
              alt={`Luxury ${idx + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}







function JourneySection() {
  const cards = [
    {
      img:frolls1 ,
      title: "BLACK BADGE GHOST ÉKLEIPSIS",
      desc: "Inspired by the seldom-seen alignment of Sun and Moon, this Private Collection preserves the essence of a total solar eclipse — allowing owners to grasp and savour the fleeting phenomenon.",
    },
    {
      img: frolls2,
      title: "BLACK BADGE CULLINAN BLUE SHADOW",
      desc: "Introducing Black Badge Cullinan Blue Shadow, a Private Collection inspired by the outer limits of Earth’s atmosphere, an intense blue zone where darkness becomes visible.",
    },
    {
      img: frolls3,
      title: "BLACK BADGE WRAITH BLACK ARROW",
      desc: "A collection car inspired by the remarkable ventures of Thunderbolt — a lightning-quick vehicle that broke the land-speed record three times. As one of the most powerful models in Rolls-Royce history, Black Badge Wraith embodies Thunderbolt’s intrepid legacy of speed.",
    },
  ];

  return (
    <section className="w-full bg-black text-white px-6 py-20">
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wider">
          CONTINUE YOUR JOURNEY
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-2">
          Delve further into stories of Inspiring Greatness.
        </p>
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="border border-gray-700 rounded-lg overflow-hidden hover:shadow-2xl transition duration-500"
          >
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-3">{card.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer link */}
      <div className="text-center mt-12">
        <a
          href="#"
          className="inline-block text-sm tracking-wider uppercase font-light hover:underline"
        >
          Inspiring Greatness →
        </a>
      </div>
    </section>
  );
}



// ---------------------- Premium Footer ----------------------
function PremiumFooter() {
  return (
    <footer className="w-full sticky bottom-0 z-[-99] bg-black text-white pt-12 sm:pt-14 pb-6 px-6 sm:px-10 lg:px-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between gap-8 sm:gap-10">
        {/* Logo & Motto */}
        <div className="flex-1 mb-6 md:mb-0">
          <img src={logo} alt="Rolls Royce" className="h-10 sm:h-12 mb-3" />
          <p className="text-gray-400 text-xs sm:text-sm tracking-widest font-extralight">
            Inspiring Greatness since 1904.
          </p>
        </div>
        {/* Navigation Columns */}
        <div className="flex-[2] grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 text-xs sm:text-sm">
          <div>
            <div className="uppercase text-gray-300 font-light mb-3 sm:mb-4 tracking-wide">
              Discover
            </div>
            <ul className="text-gray-400 space-y-1">
              <li>Black Badge</li>
              <li>Phantom</li>
              <li>Ghost</li>
              <li>Cullinan</li>
            </ul>
          </div>
          <div>
            <div className="uppercase text-gray-300 font-light mb-3 sm:mb-4 tracking-wide">
              Company
            </div>
            <ul className="text-gray-400 space-y-1">
              <li>History</li>
              <li>Craftsmanship</li>
              <li>Sustainability</li>
            </ul>
          </div>
          <div>
            <div className="uppercase text-gray-300 font-light mb-3 sm:mb-4 tracking-wide">
              Ownership
            </div>
            <ul className="text-gray-400 space-y-1">
              <li>Accessories</li>
              <li>Services</li>
              <li>Find a Dealer</li>
            </ul>
          </div>
          <div>
            <div className="uppercase text-gray-300 font-light mb-3 sm:mb-4 tracking-wide">
              Connect
            </div>
            <ul className="text-gray-400 space-y-1">
              <li>Contact Us</li>
              <li>Careers</li>
              <li>Press</li>
            </ul>
            <div className="mt-3 flex gap-3">
              {/* Add social icons here if you wish */}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8 sm:mt-10 border-t border-white/10 pt-4 sm:pt-5 text-center text-[10px] sm:text-xs text-gray-500">
        © {new Date().getFullYear()} Rolls-Royce Motor Cars. All Rights Reserved.
      </div>
    </footer>
  );
}

// ---------------------- Final Export ----------------------
export default function RollsRoyceSections() {
  return (
    <>
      <HeritageSection />
      <PerformanceSection />
      < PerformanceSectionVideo />
      < PerformanceSectionVideo2 />
      <LifestyleGallery />
      <JourneySection />
      <PremiumFooter />
    </>
  );
}
