export type Feedback = {
    name: string;
    message: string;
    avatarUrl?: string;
    stars: number;
  };
  
  export type FeedbackCardProps = {
    testimonial: Feedback;
  };
  
  export type FeedbackRollingSectionProps = {
    id?: string;
    classes?: string;
    title: string;
    subtitle: string;
    feedbacks: Feedback[];
  };
  