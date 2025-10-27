import { CompanyAccount } from './class/CompanyAccount'
import { NewAccount } from './class/NewAccount'
import { PeopleAccount } from './class/PeopleAccount'

const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Alexandre', 10, true)
console.log(peopleAccount)
console.log('\n')
peopleAccount.deposit(10)
peopleAccount.withdraw(1)
peopleAccount.getBalance()

console.log('\n---------------------------------------------------------\n')    
const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20, true)
console.log(companyAccount)
console.log('\n')
companyAccount.deposit(20)
companyAccount.withdraw(20)
companyAccount.getBalance()
companyAccount.getLoan(1000)
companyAccount.getBalance()

console.log('\n---------------------------------------------------------\n')    
const newAccount: NewAccount = new NewAccount()
console.log(newAccount)
console.log('\n')
newAccount.getBalance()
newAccount.newDeposit(50)
newAccount.getBalance()

