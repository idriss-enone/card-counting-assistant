let count = 0;

function cc(card){
  switch(card){
    case 2:
      ++count;
      break;
    case 3:
      ++count;
      break; 
    case 4:
      ++count;
      break;
    case 5:
      ++count;
      break;
    case 6:
      ++count;
      break;
    case 10:
      --count;
      break;
    case "J":
      --count;
      break;
    case "Q":
      --count;
      break;
    case "K":
      --count;
      break;
    case "A":
      --count;
      break;

    default:
        count;
        break

  }
  if(count > 0){
    return `${count} Bet`
  }else{
    return `${count} Hold`
  }
  
}

console.log("=== Séquence 1 ===");
let r1 = cc(2);
let r2 = cc(3);
let r3 = cc(4);
let r4 = cc(5);
let r5 = cc(6);

console.log("Résultat :", r5); // 5 Bet


console.log("=== Séquence 2 ===");
let r6 = cc(7);
let r7 = cc(8);
let r8 = cc(9);

console.log("Résultat :", r8); // 0 Hold


console.log("=== Séquence 3 ===");
let r9 = cc(10);
let r10 = cc("J");
let r11 = cc("Q");
let r12 = cc("K");
let r13 = cc("A");

console.log("Résultat :", r13); // -5 Hold


console.log("=== Séquence 4 ===");
let s1 = cc(3);
let s2 = cc(7);
let s3 = cc("Q");
let s4 = cc(8);
let s5 = cc("A");
console.log("Résultat :", s5); // -1 Hold

console.log("=== Séquence 5 ===");
let t1 = cc(2);
let t2 = cc("J");
let t3 = cc(9);
let t4 = cc(2);
let t5 = cc(7);
console.log("Résultat :", t5); // 1 Bet

console.log("=== Séquence 6 ===");
let t6 = cc(2);
let t7 = cc(2);
let t8 = cc(10);
console.log("Résultat :", t8); // 1 Bet

console.log("=== Séquence 7 ===");
let t9 = cc(3);
let t10 = cc(2);
let t11 = cc("A");
let t12 = cc("A");
let t13 = cc(10);
console.log("Résultat :", t13); // -1 Hold
