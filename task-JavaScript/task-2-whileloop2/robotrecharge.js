/*Robot recharge
A robot starts with 0% battery.
Keep adding 20% per loop and print "Charging... battery at X%"
Stop when battery reaches 100% and print "Fully charged!"

*/
var battery = 0;

while (battery < 100) {
    battery += 20;
    console.log("Charging... battery at " + battery + "%");
}
console.log("Fully charged!");
