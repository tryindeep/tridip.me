import Image from "next/image";

export default function Banner() {
  return <div className="hero-banner" aria-hidden="true">
    <Image className="banner-day" src="/images/hero-landscape-day.png" alt="" fill priority sizes="(min-width: 1920px) 40.2vw, (min-width: 806px) 770px, (min-width: 561px) calc(100vw - 36px), 100vw" />
    <Image className="banner-night" src="/images/hero-landscape-v2.png" alt="" fill loading="lazy" sizes="(min-width: 1920px) 40.2vw, (min-width: 806px) 770px, (min-width: 561px) calc(100vw - 36px), 100vw" />
    <div className="banner-caption">PORTFOLIO <span>·</span> SOFTWARE ENGINEERING</div>
  </div>;
}
