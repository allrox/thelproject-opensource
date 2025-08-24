"use client";

// 1. Icons & External libs
import {
  LightbulbFilament,
  Target,
  Flame,
  Brain,
  ChartLineUp,
  Clock,
  ArrowsOutCardinal,
  Bag,
  Tag,
  GenderMale,
  GenderFemale,
  Heart,
} from "phosphor-react";

// 2. Main layout components
import TopBar from "@/components/TopBar/TopBar";
import Footer from "@/components/Footer/Footer";

// 3. Project sections
import HeroImage from "@/components/HeroImage/HeroImage";
import HeroSection from "@/components/Hero/HeroSection";
import HeroVideo from "@/components/HeroVideo/HeroVideo";
import HeroVideoColumns from "@/components/HeroVideoColumns/HeroVideoColumns";
import HeroTwoColumns from "@/components/HeroTwoColumns/HeroTwoColumns";
import HeroForm from "@/components/HeroForm/HeroForm";
import Profile from "@/components/Highlight/HighlightSection";
import PortfolioSection from "@/components/Portfolio/PortfolioSection";
import VideoSection from "@/components/Video/VideoSection";
import ColumnsSection from "@/components/Columns/ColumnsSection";
import FeaturesSection from "@/components/Features/FeaturesSection";
import TargetUsers from "@/components/Audience/AudienceSection";
import CasesSection from "@/components/Showcase/ShowcaseSection";
import PricingCards from "@/components/Plans/PlansSection";
import TestimonialSection from "@/components/Feedback/FeedbackSection";
import Warranty from "@/components/Warranty/Warranty";
import Faq from "@/components/Faq/FaqSection";
import FinalCtaSection from "@/components/FurtherQuestions/FurtherQuestions";

// 4. Common components (buttons, badges, etc.)
import { ThemeToggle } from "@/components/common/ThemeToggle/ThemeToggle";
import Section from "@/components/common/Section/Section";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import SmallButton from "@/components/common/Button/SmallButton";
import MediumButton from "@/components/common/Button/MediumButton";
import LargeButton from "@/components/common/Button/LargeButton";
import IconButton from "@/components/common/Button/IconButton";
import SmIconButton from "@/components/common/Button/SmIconButton";
import LgIconButton from "@/components/common/Button/LgIconButton";
import Badge from "@/components/common/Badge/Badge";
import LargeBadge from "@/components/common/Badge/LargeBadge";
import { Mosaic } from "@/components/Mosaic/Mosaic";
import FeedbackRollingSection from "@/components/FeedbackScroll/FeedbackRollingSection";
import Team from "@/components/Team/Team";

export default function Home() {
  const title = "Transform Your Body With the Legend";
  const subtitle =
    "More than just muscle, It’s about discipline, mindset and consistency.";

  return (
    <main>
      <TopBar showIcon={true} title="The Ultimate Bodybuilding Program" />

      <HeroSection
        title={title}
        subtitle={subtitle}
        ctaLabel="Start Now"
        navbar={true}
        videoId="TN29zjT3tcY"
        startAt={25}
        bgBlur={true}
        imageLight="/hero-light.webp"
        imageDark="/hero-dark.webp"
      />

      <HeroImage
        id="hero-image"
        navbar={true}
        title={title}
        subtitle={subtitle}
        buttonLabel="Start Now"
      />

      <HeroVideo
        id="method"
        navbar={true}
        title={title}
        subtitle={subtitle}
        videoUrl="https://www.youtube.com/watch?v=ncfUv2Wyvjo"
        shortDescription="Discover the principles that built champions. This isn’t just a workout, it’s a lifestyle."
        buttonLabel="Start Now"
        buttonURL="#profile"
        pulse={true}
        animate={true}
      />

      <HeroVideoColumns
        id=""
        navbar={true}
        title={title}
        subtitle={subtitle}
        videoUrl="https://www.youtube.com/watch?v=ncfUv2Wyvjo"
        // shortDescription="Discover the principles that built champions. This isn’t just a workout, it’s a lifestyle."
        buttonLabel="Start Now"
        buttonURL="#profile"
        animate={true}
        pulse={true}
      />

      <HeroTwoColumns
        navbar={true}
        imageFirst={true}
        title={title}
        subtitle={subtitle}
        label="Start now!"
        url="#profile"
        image="/personal-trainer.webp"
        alt="Personal trainer portrait"
        pulse={true}
      />

      <HeroForm
        navbar={true}
        title="Join the Movement and show the world your best version"
        description="Sign up now and start your journey to greatness. It’s time to build the body you’ve always wanted."
      />

      <Section id="Mosaic" classes="bg-[var(--bg-neutral-500)]">
        <SectionTitle as="h2">Choose your training profile</SectionTitle>
        <SectionTitle as="h3" className="!mb-16">
          Tailor made training plans guided by your specific objectives
        </SectionTitle>
        <Mosaic
          title="Women's training"
          imgURL="./profile-woman.webp"
          imageFirst={false}
          icon={<GenderFemale size={48} weight="thin" />}
        >
          <p>
            Empower your fitness journey with strength, grace, and tailored
            routines{" "}
            <mark>designed specifically for women’s bodies and goals.</mark>
          </p>
        </Mosaic>
        <Mosaic
          title="Men’s Training"
          imgURL="./profile-man.webp"
          imageFirst={true}
          icon={<GenderMale size={48} weight="thin" />}
        >
          <p>
            <mark>Build muscle, boost performance, and push your limits</mark>{" "}
            with structured training focused on strength, power, and endurance.
          </p>
        </Mosaic>
        <Mosaic
          title="Senior Wellness"
          imgURL="./profile-senior.webp"
          imageFirst={false}
          icon={<Heart size={48} weight="thin" />}
        >
          <p>
            Stay active, flexible, and strong with low-impact training plans{" "}
            <mark>
              designed to support vitality and independence at any age.
            </mark>
          </p>
        </Mosaic>
      </Section>

      <Profile
        id="profile"
        classes="bg-[var(--bg-neutral-600)]"
        title="About the Coach"
        subtitle="I wasn’t born strong. I built myself, one rep at a time."
        imageUrl="/arnold-profile.webp"
        content="Arnold Schwarzenegger is more than a bodybuilding icon, he’s a mindset. From a small town in Austria to the top of Hollywood and global politics, he always relied on one unshakable principle: discipline over everything."
        animate={true}
        ctaLabel="What about benefits?"
        leadIcon={<LightbulbFilament size={32} />}
        url="#features"
        pulse={true}
      />

      <PortfolioSection
        id="Portfolio"
        classes="bg-[var(--bg-neutral-400)] text-gray-100"
        title="Latest Projects"
        subtitle="Take a look at some projects made with our quality signature"
        portfolio={[
          {
            name: "",
            image: "/projeto1.webp",
            shortDescription: "Short Description",
          },
          {
            name: "",
            image: "/projeto2.webp",
            shortDescription: "Short Description",
          },
          {
            name: "",
            image: "/projeto3.webp",
            shortDescription: "Short Description",
          },
          {
            name: "",
            image: "/projeto4.webp",
            shortDescription: "Short Description",
          },
          {
            name: "",
            image: "/projeto5.webp",
            shortDescription: "Short Description",
          },
          {
            name: "",
            image: "/projeto6.webp",
            shortDescription: "Short Description",
          },
        ]}
      />

      <Section id="buttons-test-section" classes="bg-[var(--bg-neutral-500)]">
        <div className="flex flex-col justify-items-center items-center gap-10">
          <SectionTitle as="h2">Component Samples</SectionTitle>
          <div className="flex flex-col justify-items-center items-center gap-4">
            <SectionTitle as="h3">Badges</SectionTitle>
            <Badge content="Badge" />
            <Badge
              leadIcon={<Tag size={18} />}
              trailIcon={<Tag size={18} />}
              content="Badge"
            />
            <LargeBadge
              leadIcon={<Tag size={18} />}
              trailIcon={<Tag size={18} />}
              content="Badge"
            />
          </div>

          <div className="flex flex-col justify-items-center items-center gap-8">
            <div>
              <SectionTitle as="h3">Buttons</SectionTitle>
              <p>
                Pulsing glow recently added to buttons through
                &lsquo;pulse&lsquo; property.
              </p>
            </div>
            <SmallButton
              id="small-icon"
              label="Small Button"
              url="#"
              leadIcon={<Bag size={18} weight="bold" />}
              trailIcon={<Bag size={18} weight="bold" />}
              pulse={true}
            />

            <MediumButton
              id="lead-icon"
              label="Medium Button"
              url="#plan"
              leadIcon={<Bag size={28} weight="bold" />}
              trailIcon={<Bag size={28} weight="bold" />}
              pulse={true}
            />

            <LargeButton
              id="large-button"
              label="Large Button"
              url="#"
              leadIcon={<Bag size={28} weight="bold" />}
              trailIcon={<Bag size={28} weight="bold" />}
              pulse={true}
            />
          </div>

          <div className="flex flex-col justify-items-center items-center gap-4">
            <SectionTitle as="h3">Icon Buttons</SectionTitle>
            <SmIconButton
              id="small-icon-button"
              url="#plan"
              icon={<Bag size={20} weight="bold" />}
              pulse={true}
            />

            <IconButton
              id="icon-button"
              url="#plan"
              icon={<Bag size={24} weight="bold" />}
              pulse={true}
            />
            <LgIconButton
              id="large-icon-button"
              url="#plan"
              icon={<Bag size={32} weight="bold" />}
              pulse={true}
            />
          </div>
        </div>
      </Section>

      <VideoSection
        id="method"
        classes="bg-[var(--bg-neutral-300)]"
        title="The Method Behind the Muscle"
        subtitle="Discover the principles that built champions. This isn’t just a workout, it’s a lifestyle."
        shortDescription="Join Arnold as he shares the secrets of his success and how you can apply them to your own life."
        videoUrl="https://www.youtube.com/embed/o9zCgPtsups?autoplay=0&controls=0&modestbranding=0&playlist=o9zCgPtsups"
        animate={true}
      />

      <ColumnsSection
        title="Success Pillars"
        subtitle=""
        classes="bg-[var(--bg-neutral-200)]"
        columns={[
          {
            title: "Discipline",
            content:
              "The foundation of every success story. Train your mind to push through the pain. Discipline means showing up even when motivation fades.\n It’s the daily commitment that fuels long-term achievement.",
          },
          {
            title: "Consistency",
            content:
              "Results don’t come overnight. Commit to the grind and watch your body transform. Small efforts, repeated daily, lead to massive change over time.\nSuccess is built on habits, consistency turns goals into reality.",
          },
          {
            title: "Mindset",
            content:
              "Strength is as much mental as it is physical. Cultivate a champion’s mentality. Your thoughts shape your actions. A resilient mindset pushes you past limits.\nBelieve in your potential, your mind is your greatest tool for growth.",
          },
        ]}
      />

      <FeaturesSection
        id="features"
        classes="bg-[var(--bg-neutral-300)]"
        title="Built to Push Your Limits"
        label="See Pricing"
        url="#plan"
        subtitle="Six core principles forged from decades of discipline, designed to transform your body, and your mindset."
        features={[
          {
            icon: Target,
            title: "Precision Hypertrophy",
            description:
              "Targeted workouts designed to maximize muscle growth — no wasted reps, no guesswork.",
          },
          {
            icon: Flame,
            title: "Old-School Discipline",
            description:
              "Built on the principles that shaped Mr. Olympia. No shortcuts. Just pure intensity.",
          },
          {
            icon: Brain,
            title: "Mindset Training",
            description:
              "Strength starts with the mind. Develop the focus and resilience of a true champion.",
          },
          {
            icon: ChartLineUp,
            title: "Trackable Progress",
            description:
              "Every session, every lift, every improvement — measured and optimized over time.",
          },
          {
            icon: Clock,
            title: "Efficient Routines",
            description:
              "Short on time? No problem. High-output sessions designed to fit any schedule.",
          },
          {
            icon: ArrowsOutCardinal,
            title: "Built for All Levels",
            description:
              "Whether you're a beginner or advanced, the system adapts to challenge and evolve with you.",
          },
        ]}
      />

      <TargetUsers
        title="Who is this for?"
        classes="bg-[var(--bg-neutral-400)]"
        subtitle="This program is for anyone who wants to take their fitness to the next level. Whether you’re a beginner or an experienced athlete, this program will help you achieve your goals."
        audience={[
          {
            description:
              "Beginners looking to kickstart their fitness journey.",
          },
          {
            description:
              "Intermediate lifters wanting to break through plateaus.",
          },
          {
            description: "Advanced athletes seeking a new challenge.",
          },
          {
            description:
              "Anyone ready to commit to a disciplined training regimen.",
          },
        ]}
      />

      <CasesSection
        id="cases"
        classes="bg-[var(--bg-neutral-300)] text-gray-100"
        title="Real Results. No Filters. No Excuses."
        subtitle="Transformations that speak louder than words. Every rep, every set, every drop of sweat, this is what discipline delivers."
        cases={[
          {
            name: "John Doe",
            imageBefore: "/model.webp",
            imageAfter: "/model.webp",
            shortDescription: "Lost 20 lbs in 12 weeks with Arnold’s program.",
          },
          {
            name: "Daniel Smith",
            imageBefore: "/model.webp",
            imageAfter: "/model.webp",
            shortDescription: "Gained 15 lbs of muscle in 8 weeks.",
          },
          {
            name: "Mary Johnson",
            imageBefore: "/model.webp",
            imageAfter: "/model.webp",
            shortDescription:
              "Transformed her physique and mindset in just 10 weeks.",
          },
          {
            name: "Kris Brown",
            imageBefore: "/model.webp",
            imageAfter: "/model.webp",
            shortDescription: "Achieved a 10% body fat reduction in 6 weeks.",
          },
          {
            name: "Mary Green",
            imageBefore: "/model.webp",
            imageAfter: "/model.webp",
            shortDescription:
              "Increased strength and endurance in just 4 weeks.",
          },
          {
            name: "Tom White",
            imageBefore: "/model.webp",
            imageAfter: "/model.webp",
            shortDescription:
              "Transformed his physique and mindset in just 10 weeks.",
          },
        ]}
      />

      <PricingCards
        id="plan"
        classes="bg-[var(--bg-neutral-500)] text-gray-100"
        title="Choose Your Path to Greatness"
        subtitle="Select the program that fits your goals and lifestyle."
        cards={[
          {
            image: "/elite-stamp.webp",
            title: "Elite Program",
            subtitle: "A complete system for those who demand the best.",
            description: "",
            oldPrice: "R$ 399,99",
            newPrice: "R$ 199,99",
            label: "Buy now!",
            target: "_blank",
            ctaId: "cta-pricing-card",
            url: "https://pay.hotmart.com/G99362182O",
            pulse: true,
          },
        ]}
      />

      <FeedbackRollingSection
        id="customers"
        classes="bg-[var(--bg-neutral-300)]"
        title="Voices of Transformation"
        subtitle="Hear from real people who embraced the grind, followed the method, and changed their lives one rep at a time."
        feedbacks={[
          {
            name: "John Doe",
            message: "This is a great product! Highly recommend it.",
            avatarUrl: "/avatars/john.webp",
            stars: 5,
          },
          {
            name: "Jane Smith",
            message: "Amazing experience! Will definitely use it again.",
            avatarUrl: "/avatars/jane.webp",
            stars: 4,
          },
          {
            name: "Alice Johnson",
            message: "Fantastic service! Exceeded my expectations.",
            avatarUrl: "/avatars/alice.webp",
            stars: 5,
          },
          {
            name: "Bob Brown",
            message: "Very satisfied with the results. Thank you!",
            avatarUrl: "/avatars/bob.webp",
            stars: 5,
          },
          {
            name: "Charlie Green",
            message: "Great value for money. Highly recommend it.",
            avatarUrl: "/avatars/charlie.webp",
            stars: 5,
          },
          {
            name: "Diana White",
            message: "Excellent support and service. Will use again.",
            avatarUrl: "/avatars/diana.webp",
            stars: 4,
          },
        ]}
      />

      <Team
        members={[
          {
            name: "AllRox",
            role: "Product Designer, UX Engineer",
            image: "/allrox-teamplayer.webp",
            description:
              "AllRox brings together marketing, business, and product design with a hands-on approach. He designs smart user experiences, codes them into reality, and drives results with a sharp sense of strategy.",
            linkedin: "https://www.linkedin.com/allrox",
            instagram: "https://www.instagram.com/allrox",
            whatsapp: "https://wa.me/5521969104763",
            github: "https://github.com/allrox",
          },
        ]}
      />

      <TestimonialSection
        id=""
        classes="bg-[var(--bg-neutral-400)]"
        title="Voices of Transformation"
        subtitle="Hear from real people who embraced the grind, followed the method, and changed their lives one rep at a time."
        feedbacks={[
          {
            name: "John Doe",
            message: "This is a great product! Highly recommend it.",
            avatarUrl: "/avatars/john.webp",
            stars: 5,
          },
          {
            name: "Jane Smith",
            message: "Amazing experience! Will definitely use it again.",
            avatarUrl: "/avatars/jane.webp",
            stars: 4,
          },
          {
            name: "Alice Johnson",
            message: "Fantastic service! Exceeded my expectations.",
            avatarUrl: "/avatars/alice.webp",
            stars: 5,
          },
          {
            name: "Bob Brown",
            message: "Very satisfied with the results. Thank you!",
            avatarUrl: "/avatars/bob.webp",
            stars: 5,
          },
          {
            name: "Charlie Green",
            message: "Great value for money. Highly recommend it.",
            avatarUrl: "/avatars/charlie.webp",
            stars: 5,
          },
          {
            name: "Diana White",
            message: "Excellent support and service. Will use again.",
            avatarUrl: "/avatars/diana.webp",
            stars: 4,
          },
        ]}
      />

      <Warranty
        id="cta-buy-now"
        classes="bg-[var(--bg-neutral-500)]"
        url="https://pay.hotmart.com/G99362182O"
        target="_blank"
        title="What if it doesn’t work?"
        subtitle="Don't worry! We offer a 30-day warranty on all our programs."
        label="Buy Now!"
      />

      <Faq
        classes="bg-[var(--bg-neutral-400)]"
        title="Frequently Asked Questions"
        subtitle="Got questions? We’ve got answers. Here are some of the most common inquiries we receive."
        initialOpenIndex={0}
        faqs={[
          {
            question: "What is the program about?",
            answer:
              "This program is designed to help you build muscle, lose fat, and improve your overall fitness level. It includes workout plans, nutrition guides, and mindset training.",
          },
          {
            question: "How long does the program last?",
            answer:
              "The program is designed to be followed for 12 weeks, but you can continue using the principles and workouts for as long as you like.",
          },
          {
            question: "Do I need any special equipment?",
            answer:
              "Basic gym equipment is recommended, but many exercises can be modified for home workouts with minimal equipment.",
          },
          {
            question: "Is this program suitable for beginners?",
            answer:
              "Absolutely! The program is designed to be adaptable for all fitness levels.",
          },
        ]}
      />

      <FinalCtaSection
        id="further-questions"
        classes="bg-[var(--bg-neutral-500)]"
        ctaId="whatsapp-further-questions"
        title="Any further questions?"
        subtitle="Contact us for more information"
        label="Get in touch!"
        url="https://wa.me/5521969104763?text=Hey%20there!%20I%20Visited%20your%20website%20and%20wanna%20talk%20about%20your%20services."
        target="_blank"
      />

      <ThemeToggle />

      <Footer />
    </main>
  );
}
