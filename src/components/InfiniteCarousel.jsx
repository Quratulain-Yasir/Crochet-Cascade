import Marquee from "react-fast-marquee";

function InfiniteCarousel() {
  return (
    <Marquee speed={50} gradient={false} pauseOnHover={false} className="bg-gradient-to-r from-[#f8d0ac] to-[#F7C8D0] py-4">
      <span className="mr-8">Timeless Handmade Art ✴</span>
      <span className="mr-8">Comfort Meets Creativity ✴</span>
      <span className="mr-8">Stitches With Love ✴</span>
      <span className="mr-8">Timeless Handmade Art ✴</span>
      <span className="mr-8">Comfort Meets Creativity ✴</span>
      <span className="mr-8">Stitches With Love ✴</span>
      <span className="mr-8">Timeless Handmade Art ✴</span>
      <span className="mr-8">Comfort Meets Creativity ✴</span>
      <span className="mr-8">Stitches With Love ✴</span>
    </Marquee>
  );
}

export default InfiniteCarousel;
