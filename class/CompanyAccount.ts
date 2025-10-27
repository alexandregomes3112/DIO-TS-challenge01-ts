import { DioAccount } from "./DioAccount"

export class CompanyAccount extends DioAccount {

  constructor(name: string, accountNumber: number, status: boolean){
    super(name, accountNumber, status)
  }

  getLoan = (balance: number): void => {
    if(this.getStatus() === true){
      const currentBalance = this.balance
      this.setBalance(currentBalance + balance)
    console.log(`${this.getName()} Voce pegou um empréstimo de R$ ${balance}`)
    }
  }
}
