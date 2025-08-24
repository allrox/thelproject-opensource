export type Showcase = {
    name: string;
    imageBefore?: string;
    imageAfter?: string;
    shortDescription?: string;
};

export type ShowcaseCardProps = {
    caseItem: Showcase;
    animate: boolean;
};

export type ShowcaseSectionProps = {
    id?: string;
    classes?:string;
    title: string;
    subtitle?: string;
    cases: Showcase[];
};
