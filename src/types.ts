export type OneD = Record<string, number>;                       // T, I, ST
export type TwoD = Record<string, Record<string, number>>;       // d

export interface InputPayload {
  T: OneD;
  I: OneD;
  ST: OneD;
  OV_limit?: OneD;
  d: TwoD;
  e: TwoD;
}
