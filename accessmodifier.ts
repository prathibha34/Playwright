class accessmodifier{

    public  qq: Number=89;
    private tt:String = "mmmmmm";
    protected ss:boolean = true;

     car():void{
        console.log("protected accessble for class and its sub class");

    }
     bike():void{
        console.log(this.qq,"public accessmodifier");
        console.log(this.tt,"private accessmodifier");
        console.log(this.ss,"protected accessmodifier");
    }

}
class subclass extends accessmodifier{
    
    
}
let vehicle = new accessmodifier();
vehicle.bike();
vehicle.car();
console.log(vehicle.qq);
//console.log(vehicle.tt);  error
//console.log(vehicle.ss); error

