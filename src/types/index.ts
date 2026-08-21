export interface TFQuestion {
  id: string;
  statement: string;
  answer: boolean;
  explanation: string;
}

export interface MCQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ContentBlock {
  type: 'paragraph' | 'heading' | 'bullets' | 'callout' | 'keyterm';
  text?: string;
  items?: string[];
  /** for keyterm label or callout title */
  label?: string;
  /** for callouts */
  variant?: 'info' | 'warning' | 'tip';
}

export interface Section {
  id: number;
  title: string;
  subtitle: string;
  content: ContentBlock[];
  type: 'tf' | 'mc';
  tfQuestions?: TFQuestion[];
  mcQuestions?: MCQuestion[];
  /** percentage required to pass, e.g. 80 */
  passRate?: number;
}
