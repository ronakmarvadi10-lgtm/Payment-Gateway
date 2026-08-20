import "./Hero.css";
import { useState, useEffect } from "react";

function Hero() {
const banners = [
  {
    image:
      "https://hips.hearstapps.com/hmg-prod/images/best-puma-running-shoes-67167953aa681.jpg",
    title: "FOREVER. FASTER.",
    subtitle: "Discover the latest PUMA Collection",
  },
  {
    image:
      "https://th.bing.com/th/id/R.db7f6b49b5a0ce0d94f6ccafbda1e68b?rik=%2bUFOe55EeCDcMw&riu=http%3a%2f%2fwww.holabirdsports.com%2fcdn%2fshop%2fcollections%2fcollection-puma-foreverrun-nitro-2-running-shoes-ss25-800x450.jpg%3fv%3d1738862963&ehk=qAOyw6E6AcEbivZYmHFnem8gzlRaYG3I9XVXroFanQ0%3d&risl=&pid=ImgRaw&r=0",
    title: "SPORTS COLLECTION",
    subtitle: "Performance Meets Style",
  },
  {
    image:
      "https://weartesters.com/uploads/2022/10/Puma-Deviate-Nitro-2-Featured.png",
    title: "NEW ARRIVALS",
    subtitle: "Upgrade Your Style",
  },
];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${banners[current].image})`,
      }}
    >
      <div className="overlay">

        <h4>NEW ARRIVALS</h4>

        <h1>{banners[current].title}</h1>

        <p>{banners[current].subtitle}</p>

      </div>
    </section>
  );
}

export default Hero;