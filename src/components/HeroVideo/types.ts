export type VideoSectionProps = {
    id?: string;
    navbar?: boolean;
    classes?: string;
    title: string;
    subtitle?: string;
    shortDescription?: string;
    buttonLabel?: string;
    buttonURL?: string;
    videoUrl: string;
    animate: boolean;
    pulse?: boolean; // Added pulse prop for glowing effect
};
