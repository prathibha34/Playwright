
class SureshIt{

    phn: Number=9866555590;//instance varibles

    static name: string= 'prathibha'; //static variable

    Institute(): void{
        let institute: String='SureshIT';  // local variables
        console.log("local variable",institute);
        console.log("the name of the institute is" + "  "+institute);
        console.log("istance variables", this.phn); 
    }

    Address(): any{

        var address: String = 'Ameerpet';
        console.log(address);
        var address: String = 'yusufguda';
        console.log("the address of the institute is" + "  "+address);
        console.log("static variable", SureshIt.name);

    }

    PhoneNumber():undefined{
         var phone_number: Number = 23456789;
         console.log("the number of the institute is" + "  "+phone_number);

    }
    static materials(): void{
        console.log("static method",SureshIt.name);
       
    }

}
let obj= new SureshIt();
obj.Institute();
obj.PhoneNumber();
obj.Address();

SureshIt.materials();

