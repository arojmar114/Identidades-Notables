export enum ViewState {
  HOME = 'HOME',
  REFERENCE = 'REFERENCE',
  PRACTICE = 'PRACTICE',
}

export enum IdentityType {
  SQUARE_SUM = 'SQUARE_SUM',       // (a+b)^2
  SQUARE_DIFF = 'SQUARE_DIFF',     // (a-b)^2
  DIFF_SQUARES = 'DIFF_SQUARES',   // (a+b)(a-b)
  MIXED = 'MIXED'
}

export enum ProblemType {
  EXPAND = 'EXPAND',   // (x+1)^2 -> ?
  FACTOR = 'FACTOR'    // x^2+2x+1 -> ?
}

export interface MathProblem {
  expression: string;
  type: ProblemType;
  identityType: IdentityType;
  difficulty: string;
  hint: string;
}

export interface ValidationResult {
  isCorrect: boolean;
  feedback: string;
  correctedAnswer?: string;
}
