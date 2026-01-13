function isCenturyYear(num){
    if(num%100==0){
        return true
    }    

    else{
        return false
    }

}

console.log(isCenturyYear(1524));
