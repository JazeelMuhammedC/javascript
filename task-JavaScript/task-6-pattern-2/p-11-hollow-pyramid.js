var n=5
for (let r = 1; r <= n; r++) {//row=9

    let pattern = ""//to empty row string

   
    for (let c = 1; c <= 9; c++) {

        if((r==n&&c%2!=0)||r+c==n+1||c-r==n-1){
            pattern+="*"
        }
        else{
            pattern+=" "
        }

    }

    console.log(pattern);

}