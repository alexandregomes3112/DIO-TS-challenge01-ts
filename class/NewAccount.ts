import { DioAccount } from "./DioAccount"

export class NewAccount extends DioAccount {

  constructor(name: string = 'New Account', accountNumber: number = 9999, status: boolean = true){
    super(name, accountNumber, status)
  }


  newDeposit = (balance: number): void => {
    this.setBalance(this.balance + balance + 10)
    console.log(`${this.getName()} Voce depositou R$ ${balance} na sua nova conta`)
  }
}   