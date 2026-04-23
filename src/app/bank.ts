export interface Transaction {
  date: string;
  description: string;
  type: number | string; 
  amount: number | string;
  balance: string;
}

export const BANK_TRANSACTIONS: Transaction[] = [ 
  { date: "2019-11-29", description: "HACKERBANK1 BP DES: MERCH PMT ID:1358570", type: 0, amount: "$1,520.34", balance: "$12,234.45" }, 
  { date: "2019-12-01", description: "THE HACKERUNIVERSITY DES: CCD+ ID:0000232343", type: 0, amount: "$1,000.00", balance: "$12,234.45" }, 
  { date: "2019-11-25", description: "HACKERBANK DES:DEBIT O ID: 0000987945787897987987", type: 1, amount: "$2,450.45", balance: "$12,234.45" }, 
  { date: "2019-12-03", description: "HACKERBANK INC. DES:CCD+ ID: 33375894749", type: 0, amount: "$1,985.40", balance: "$12,234.45" }, 
  { date: "2019-11-29", description: "HACKERBANK DES: DEBIT O ID:00097494729", type: "Debit", amount: "$564.00", balance: "$12,234.45" }, 
  { date: "2019-11-30", description: "CREDIT CARD PAYMENT ID: 222349083", type: 1, amount: "$1,987.00", balance: "$12,234.45" } 
];