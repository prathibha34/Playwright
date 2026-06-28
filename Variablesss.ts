class Variabletypes{

    aa: Number= 10; //instance Variable
    static bb: String = "prathibha";  //static variable
    static sw :Boolean = true;

    mymethod1(): void{
        var cc:Number = 78; //local variable
        console.log(cc , "local variable");
        console.log(Variabletypes.bb, "static variable");
        console.log(this.aa,"instance variable");
    }
    static mymethod2(): void{
        console.log("static method");
        console.log(Variabletypes.bb);
        console.log(Variabletypes.sw);
    }
    
}

Variabletypes.mymethod2();

let varb = new Variabletypes();
varb.mymethod1();

