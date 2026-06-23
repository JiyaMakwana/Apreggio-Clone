import card1 from "../assets/images/card1.png";
import card2 from "../assets/images/card2.png";
import card3 from "../assets/images/card3.png";
import card4 from "../assets/images/card4.png";
import card5 from "../assets/images/card5.png";
import card6 from "../assets/images/card6.png";

export const floatingCards = [
  {
    id: "top-left",
    src: card1,
    alt: "Card 1",
    className: "w-[16rem] md:w-[18rem] lg:w-[20rem] lg:h-[30rem] aspect-[4/5]",
    xRatio: -0.28,
    yRatio: -0.22,
    zIndex: 30,
  },
  {
    id: "top-right",
    src: card2,
    alt: "Card 2",
    className: "w-[16rem] md:w-[18rem] lg:w-[22rem] lg:h-[30rem] aspect-[4/5]",
    xRatio: 0.68,
    yRatio: -0.21,
    zIndex: 29,
  },
  {
    id: "bottom-left",
    src: card3,
    alt: "Card 3",
    className: "w-[16rem] md:w-[18rem] lg:w-[22rem] lg:h-[30rem] aspect-[4/5]",
    xRatio: -0.26,
    yRatio: 0.24,
    zIndex: 28,
  },
  {
    id: "bottom-right",
    src: card4,
    alt: "Card 4",
    className: "w-[16rem] md:w-[18rem] lg:w-[22rem] lg:h-[30rem] aspect-[4/5]",
    xRatio: 0.26,
    yRatio: 0.24,
    zIndex: 27,
  },
  {
    id: "middle-left",
    src: card5,
    alt: "Card 5",
    className: "w-[16rem] md:w-[18rem] lg:w-[22rem] lg:h-[30rem] aspect-[4/5]",
    xRatio: -0.34,
    yRatio: 0,
    zIndex: 26,
  },
  {
    id: "middle-right",
    src: card6,
    alt: "Card 6",
    className: "w-[16rem] md:w-[18rem] lg:w-[20rem] lg:h-[30rem] aspect-[4/5]",
    xRatio: 0.34,
    yRatio: 0,
    zIndex: 25,
  },
];