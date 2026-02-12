import { FC } from "react";
import { Content } from "@prismicio/client";
import {
  PrismicRichText,
  SliceComponentProps,
  PrismicLink,
  PrismicImage,
} from "@prismicio/react";


export type HeroProps = SliceComponentProps<Content.HeroSlice>;

const Hero: FC<HeroProps> = ({ slice }) => {
  return (
    <section data-slice-type={slice.slice_type} data-slice-variation={slice.variation} className="flex flex-col items-center justify-center p-8 bg-[#f5f5f5] text-center">
      <PrismicImage field={slice.primary.image} />
      <PrismicRichText field={slice.primary.heading} />
      <PrismicRichText field={slice.primary.body} />
      <PrismicLink field={slice.primary.button_link} className="bg-[#000000] text-white px-4 py-2 rounded">
        {slice.primary.button_label}
      </PrismicLink>
    </section>
  );
};

export default Hero;
