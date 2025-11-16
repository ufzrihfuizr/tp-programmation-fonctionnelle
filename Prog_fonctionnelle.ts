Partie 2 :


type Student = {
   name: string ;
   grade: number ; 
   newGrade ?: number ;
   
};

const student = { name: "Léo", grade: 14 };
function updateGrade( student: Student, Grade: number ) {

student.newGrade = Grade ;
return student ;
}

updateGrade(student, 18) ;
console.log(student);

Partie 3 :



function applyNTimes(f: (x: number) => number, n: number, x: number): number {
for (let i=0;i<n;i++){
    x =  f(x) ;
 } ;

  return x ; 
}
const double = (x: number) => x * 2;

console.log(applyNTimes(double, 3, 1));

Partie 4 :
const numbers = [1, 2, 3, 4, 5, 6];



console.log(numbers.filter(
   (x: number ) => x%2 ===0 
   

    ).map((x:number) => x*2).reduce((t: number ,x: number ) => t+x) ;

Partie 4.2:
const numbers = [1, 2, 3, 4, 5, 6];



console.log(numbers.filter(
   (x: number ) => x%2 ===0 
   

    ).map((x:number) => x*2).reduce((t: number ,x: number ) => t+x) ;

    function sum( x : number[]) {
 return  x.reduce((t:number , x:number)=> t+x ) ;
      
    }
    function average( z:number[]){
      var x = 0 ;
     x= z.reduce((t:number , x:number)=> t+x) ;
    x= x/z.length ;
     return x  ;
    }

    function product (z:number[]){
      var h = 0 ;
    h = z.reduce((t:number ,x:number)=> t*x ) ;
      return h ;
    }

 console.log( product(numbers) );
Partie 5 :

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];




console.log(users.find((x )=> x.age > 18  ));

console.log(users.some((x)=> x.age <20));
console.log(users.every((x)=> x.age >10));
const names = users.map(u => u.name);
const Alice = names.includes("Alice");
const Eve = names.includes("Eve");
