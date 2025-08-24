export type HeroSectionProps = {
    id?: string
    buttonId?: string
    classes?: string
    url: string
    navbar: boolean
    imageFirst: boolean
    title: string
    subtitle: string
    label: string
    image: string
    alt: string
    pulse?: boolean; // Added pulse prop for glowing effect
}