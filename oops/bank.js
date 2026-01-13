class Bank {
    createAccount(accNo, custName, accType, balance) {

        this.accNo = accNo
        this.custName = custName
        this.accType = accType
        this.balance = balance
    }
    deposit(amount) {
        this.balance += amount
        console.log(`${this.accNo} has been credited with amount ${amount} your available balance is ${this.balance}`);

    }
    withdraw(amount) {
        if (amount > this.balance) {
            console.log("insufficient balance transaction cancelled");

        }
        else {
            console.log(`${this.accNo} has been debited with amount ${amount} your available balance is ${this.balance}`);
        }
    }
    getBalance(){
        console.log(`Your Balance Amount is ${this.balance}`);
        
    }
}

var bankInstance = new Bank()
bankInstance.createAccount(124,"UNCLE","savings",15000)
bankInstance.deposit(15000)
bankInstance.withdraw(5000)