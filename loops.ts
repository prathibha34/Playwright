class loops{
     
     whileloop():void{
       let p:number=0;
        while (p<=5) {

        console.log(p);
        p++;
        }  
    }

    dowhileloop():void{
        let nm:number = 10;
        do{
            console.log(nm);
            nm++;
        }
        while (nm<15);

    }
    forloop():void{
        for(let q=0; q<=10;q++){
            console.log(q);
        }
    }

    forOfloop():void{
        let num: number[]=[1,8,34,67,90];
        for(let n of num){
            console.log(n);

        }
    }
    
    
}
let objloop = new loops();
objloop.whileloop();
objloop.forloop();
objloop.forOfloop();
objloop.dowhileloop();
    
