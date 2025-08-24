export type HighlightSectionProps = {
    id?: string
    classes?: string
    title: string
    subtitle: string
    imageUrl?: string
    content: string
    ctaLabel?: string
    animate: boolean
    url?: string
    leadIcon?: React.ReactNode
    trailIcon?: React.ReactNode
    pulse?: boolean; // Added pulse prop for glowing effect
}