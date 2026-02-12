import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import RichText from "../RichText";

export type Page2Props = SliceComponentProps<Content.Page2Slice>;

const Page2: FC<Page2Props> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
    </section>
  );
};

export default Page2;