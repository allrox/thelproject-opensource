export type TheColumn = {
  title?: string;
  content: string;
};

export type ColumnsSectionProps = {
  title?: string;
  classes?: string;
  id?: string;
  subtitle?: string;
  columns: TheColumn[];
};
