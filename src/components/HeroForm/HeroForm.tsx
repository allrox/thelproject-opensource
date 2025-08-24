import { RocketLaunch } from "phosphor-react";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";
import { HeroFormProps } from "./types";
import Navbar from "../NavBar/Navbar";
import MediumButton from "../common/Button/MediumButton";

export default function HeroForm({
  navbar,
  title,
  description,
}: HeroFormProps) {
  return (
    <Section classes="relative bg-[var(--bg-neutral-400)]">
      {navbar && (
        <div className="sm:pb-12">
          <Navbar />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
        <div
          className="flex-col content-center items-center"
          data-aos="fade-right"
        >
          <RocketLaunch
            size={64}
            weight="thin"
            className="mx-auto my-8 text-[var(--primary)]"
          />
          <SectionTitle as="h2">{title}</SectionTitle>
          <SectionTitle as="h3">{description}</SectionTitle>
          {/* <MediumButton
                        classes="mx-auto"
                        url="#"
                        label="Discover!"
                        leadIcon={<Rocket size={32} weight="regular" />}
                    /> */}
        </div>
        <div className="flex-col">
          <div id="mc_embed_shell">
            <div id="mc_embed_signup">
              <form
                action="https://freelaemcasa.us12.list-manage.com/subscribe/post?u=3d4a596b425639fcda6eb8d04&amp;id=ca480007cc&amp;f_id=00bb09e9f0"
                method="post"
                id="mc-embedded-subscribe-form"
                name="mc-embedded-subscribe-form"
                className="validate"
                noValidate
                data-aos="fade-left"
              >
                <div
                  id="mc_embed_signup_scroll"
                  className="flex flex-col space-y-4 px-8 py-16 md:px-16 md:py-24 bg-[var(--bg-neutral-300)] rounded-lg"
                >
                  <span className="text-2xl font-bold text-[var(--primary)] mb-4">
                    Grab your special discount and save up to 50%!
                  </span>
                  <p className="text-[var(--text-neutral)]">
                    Enjoy this unique opportunity to change your body with the
                    legend&apos;s methods.
                  </p>

                  <div className="mc-field-group">
                    <input
                      type="email"
                      name="EMAIL"
                      placeholder="Your Email"
                      className="required email p-2 border border-gray-300 radius-sm w-full"
                      id="mce-EMAIL"
                      required
                    />
                  </div>

                  <div className="mc-field-group">
                    <input
                      type="text"
                      placeholder="Your Name"
                      name="FNAME"
                      id="mce-FNAME"
                      className="p-2 border border-gray-300 radius-sm w-full"
                    />
                  </div>

                  <div className="mc-field-group">
                    <input
                      type="text"
                      placeholder="Your phone"
                      name="PHONE"
                      id="mce-PHONE"
                      className="p-2 border border-gray-300 radius-sm w-full"
                    />
                  </div>

                  <div id="mce-responses" className="clear">
                    <div
                      className="response"
                      id="mce-error-response"
                      style={{ display: "none" }}
                    ></div>
                    <div
                      className="response"
                      id="mce-success-response"
                      style={{ display: "none" }}
                    ></div>
                  </div>

                  {/* Hidden spam bot field */}
                  <div
                    aria-hidden="true"
                    style={{ position: "absolute", left: "-5000px" }}
                  >
                    <input
                      type="text"
                      className="p-2 border border-gray-300 radius-sm w-full"
                      name="b_3d4a596b425639fcda6eb8d04_ca480007cc"
                      tabIndex={-1}
                      defaultValue=""
                    />
                  </div>

                  <div className="clear">
                    <MediumButton
                      label="Send"
                      type="submit"
                      name="subscribe"
                      id="mc-embedded-subscribe"
                      classes="bg-[var(--primary)] text-[var(--background)] p-2 rounded-sm mx-auto"
                    />
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* <ContactForm/> */}
          {/* <form className="flex flex-col space-y-4 px-8 py-16 md:px-16 md:py-24 bg-[var(--bg-neutral-400)] rounded-lg" data-aos="fade-left">
                        <span className="text-2xl font-bold text-[var(--primary)] mb-4">Grab your special discount and save up to 50%!</span>
                        <p>Enjoy this unique opportunity to change your body with the legend's methods.</p>
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="p-2 border border-gray-300 radius-sm"
                        />
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="p-2 border border-gray-300 radius-sm"
                        />
                        <input
                            type="text"
                            placeholder="Your Phone"
                            className="p-2 border border-gray-300 radius-sm"
                        />
                        <textarea
                            placeholder="Your Message"
                            className="p-2 border border-gray-300 radius-sm"
                            rows={3}
                        ></textarea>
                        <button
                            type="submit"
                            className="bg-[var(--primary)] text-white p-2 radius-sm"
                        >
                            Sign Up
                        </button>
                    </form> */}
        </div>
      </div>
    </Section>
  );
}
