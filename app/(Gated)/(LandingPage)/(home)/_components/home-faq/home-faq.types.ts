export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqRowProps {
  item: FaqItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}
