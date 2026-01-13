class Bank {
    db = {
        1000: { "acno": 1000, "username": "Neer", "password": 1000, "balance": 5000, transaction: [] },
        1001: { "acno": 1001, "username": "Laisha", "password": 1001, "balance": 5000, transaction: [] },
        1002: { "acno": 1002, "username": "Vyom", "password": 1002, "balance": 3000, transaction: [] },
    }

    validateAcno(acno) {
        return acno in this.db ? true : false;
    }


    authenticateUser(acno, pswd) {
        if (this.validateAcno(acno)) {
            if (pswd == this.db[acno].password) {
                console.log(`login successful`);

            }
            else {
                console.log(`incorrect password`);

            }
        }
        else {
            console.log(`invalid account number`);

        }
    }

    getBalance(acno) {
        return this.validateAcno(acno) ? this.db[acno].balance : `invalid account number`
    }
    fundTransfer(fromacno, toacno, amount) {
        if (this.validateAcno(fromacno) && this.validateAcno(toacno)) {
            if (this.db[fromacno].balance > amount) {
                this.db[fromacno].balance -= amount
                this.db[toacno].balance += amount
                console.log(`transaction completed`);

            }
            else {
                console.log(`transfer failed insufficient amount`);

            }
        }
        else {
            console.log(`transfer error`);

        }
    }
}

b1 = new Bank()
console.log(b1.validateAcno(1000));
b1.authenticateUser(1000,1006)
console.log(b1.getBalance(1001));
b1.fundTransfer(1000,1002,2000)
console.log(b1.getBalance(1000));



