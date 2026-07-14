function plus(a,b=0) {
    return a+b;
}

function hello(name = 'Inconnu') {
    
    alert("Bonjour : " + name);
}
let c= 'Christ';

function ok() {
    let b = 'JONES';
    alert(b);
    alert(c);
}
// alert(c);
// alert(b);

const carre = function(a){
    return a*a;
};
// alert (carre(20));

const cube = (a)=>{
    return a*a;
}
// 

function aire(long, larg=1) {
    return long * larg;
}
function ask() {
    let l = Number(prompt("Enter a Number please:"));
    let l2 = Number(prompt("Enter a Number2 please :"));
    alert(aire(l,l2));
}


function calcul(a,b,nfunction) {

    alert(nfunction(a,b));

}
// calcul(15,10,plus);

function facto(n) {
    if (n==0 || n==1){
        return 1;
    }else{
        return n* facto(n-1);
    }
}
// alert(facto(6));

function appliquerDeuxFois(fun, a) {
    alert(fun(a,fun(a)));
}
// appliquerDeuxFois(aire,10);

//Exercice 10:
function somme(tab) {
    let sum=0;
    tab.forEach(element => {
        sum+=element;
    });
    return sum;
}
function somme2(tab) {
    return sum = tab.reduce((n,i)=> n+=i);
}

alert(somme2([6,5,3]));