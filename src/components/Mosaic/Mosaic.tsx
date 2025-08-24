import { MosaicProps } from "./types";
import SectionTitle from "../SectionTitle/SectionTitle";

export function Mosaic({
  title,
  icon,
  imgURL,
  imageFirst,
  children,
}: MosaicProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <div
        className={`${
          imageFirst ? "order-2 md:order-2" : "order-2 md:order-1"
        } flex flex-col p-16 justify-center bg-[var(--bg-neutral-400)] min-h-[400px] md:min-h-[600px]`}
        data-aos={imageFirst ? "fade-left" : "fade-right"}
      >
        <div className="flex self-center p-3 rounded-full mb-4 bg-[var(--primary)] text-[var(--text-negative)]">
          {icon}
        </div>
        <SectionTitle
          as="h3"
          className="
                !text-2xl !font-normal !text-[var(--primary)]"
        >
          {title}
        </SectionTitle>
        <div>{children}</div>
      </div>
      <div
        className={`${
          imageFirst ? "order-1 md:order-1" : "order-1 md:order-2"
        } bg-cover bg-center min-h-[400px] md:min-h-[600px]`}
        style={{ backgroundImage: `url(${imgURL})` }}
        data-aos={imageFirst ? "fade-right" : "fade-left"}
      ></div>
    </div>
  );
}

export default Mosaic;
