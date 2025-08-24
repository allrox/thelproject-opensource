export type Project = {
    name: string;
    image: string;
    shortDescription?: string;
    projectUrl?: string
};

export type ProjectCardProps = {
    portfolioItem: Project
    animate: boolean
};

export type PortfolioSectionProps = {
    id?: string
    classes?:string
    title: string;
    subtitle?: string;
    portfolio: Project[];
};
