export abstract class DioAccount {
  private name: string
  private readonly accountNumber: number
  balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number, status: boolean = true){
    this.name = name
    this.accountNumber = accountNumber
    this.status = status
  }

  setName = (name: string): void => {
    this.name = name
    console.log(`Nome alterado com sucesso! ${name}`)
  }

  getName = (): string => {
    return this.name
  }

  getStatus = (): boolean => {
    return this.status
  }

  getBalance = (): void => {
    console.log(`${this.name} Seu saldo atual é R$ ${this.balance}`)
  }


  setBalance = (balance: number): void => {
    this.balance = balance
  }

  deposit = (balance: number): void => {
    if(this.validateStatus()){
      this.balance += balance
      console.log(`${this.name} Voce depositou R$ ${balance}`)
    }
  }

  withdraw = (balance: number): void => {
    if(this.validateStatus()){
      if(this.balance < balance){
        console.log(`${this.name} Saldo insuficiente, saque não realizado`)
        return
      }else {
        this.balance -= balance
        console.log(`${this.name} Voce sacou R$ ${balance}`)
      }
    }
  }


  private validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error(`${this.name} Conta inválida`)
  }
}
