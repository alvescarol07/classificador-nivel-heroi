// Classificador de nível de herói

let heroNome = "Ellie";
let heroXp =  9705;

if (heroXp >= 10001) {
    console.log(`${heroNome} é um Herói Radiante!`);
}

else if (heroXp >= 7500) {
    console.log(`${heroNome} é um Herói Imortal!`);
}   
else if (heroXp >= 5000) {
    console.log(`${heroNome} é um Herói Ouro!`);
}
console.log(`O Herói de nome ${heroNome} está no nível ${heroXp}.`);

