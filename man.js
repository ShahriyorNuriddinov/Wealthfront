let array = [6, -32, 87, -12, -76, 32, 866, -111];

let musbat = [0];
let manfiy = [0];

let musbatarray = 0;
let manfiyarray = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] >= 0) {
    musbat[musbatarray] = arr[i];
    musbatarray++;
  } else {
    manfiy[manfiyarray] = arr[i];
    manfiyarray++;
  }
}
console.log("Musbat sonlar:", musbat);
console.log("Manfiy sonlar:", manfiy);

let sonlar = [6, -32, 87, -12, -76, 32, 866, -111];

let Number = +prompt("Arrayda qidiriladigan sonni kiriting:");

let topildi = 0;

for (let i = 0; i < sonlar.length; i++) {
  if (sonlar[i] === Number) {
    topildi++;
    break;
  }
}

if (topildi) {
  console.log(son + " arrayda mavjud ");
} else {
  console.log(son + " arrayda yo‘q ");
}

let str = "banana";
let natija = 0;

for (let i = 0; i < str.length; i++) {
  let harf = str[i];
  if (natija[harf]) {
    natija[harf] += 1;
  } else {
    natija[harf] = 1;
  }
}

console.log(natija);
