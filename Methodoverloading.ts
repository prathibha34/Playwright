class methodoverloading{

 //method defination can be mutiple
    add(num1:number,num2:number):void;
    add(num1:number,num2:number,num3:any):void;
     add(num1:number,num2:number,num3:any,str:string):void;

    
//method implementation should be single 
    add(num1:number,num2:number,num3:number=0,str:string="null"):void{
         console.log("method2",num1+num2+num3+str);

    }
}

let loading = new methodoverloading();
loading.add(4,6);
loading.add(2,1,"prathi");
loading.add(2,1,true,"prathi");
