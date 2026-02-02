console.log('JS працює!');
function calc1(a, b) {
  const res = a + b;
  const age = String(res);
  const message = `My age ${age}`;
  console.log(message);
}

function calc2(a, b) {
  const res = a - b;
  const age = String(res);
  const message = `My age ${age}`;
  console.log(message);
}

calc(1, 2);

calc2(2022, 2007);
// той самий результат

function calc(a, b, myFoo) {
  const res = myFoo(a, b);
  const age = String(res);
  const message = `My age ${age}`;
  console.log(message);
}

calc(6, 2, function (x, y) {
  return x + y;
});

calc(2001, 2005, function (x, y) {
  return x - y;
});

//
function each(array, callback) {
  const res = [];

  for (const item of array) {
    const num = callback(item);
    res.push(num);
  }

  return res;
}

console.log(
  each([64, 49, 36, 25, 16], function (value) {
    return value * 2;
  })
);

console.log(
  each([64, 49, 36, 25, 16], function (value) {
    return value - 10;
  })
);

console.log(
  each([64, 49, 36, 25, 16], function (value) {
    return Math.sqrt(value);
  })
);


//arrow function
functionfoo(a, b, c) {
  console.log(a + b + c);
}

foo(1, 2, 3);

const arrowFoo = (a, b, c) => {
  console.log(a + b + c);
}

arrowFoo(10, 20, 30);



const arrowFooa = (a) => {
  return a * 2;
}
arrowFooa(10, 20, 30);

//це те саме
// const arrowFooa2 = (a) =

// const loo = () => ({ name: "Alice" }); неявне повернення
// const loo = () => {
//   return { name: "Alice" }
// }; //явне повернення

// console.log(loo());

// const calc3 = (a, b, callback) => {

// }

// let total = 0;

// arr.forEach((item) => {
//   total += item;
// })

// console.log(total);

// function logItems(item) {
//   console.log(item);
//   for (let i = 0; i < items.length; i += 1) {
//     console.log(`${i + 1} - ${item[i]}`)
//   }
// }

// const logItems = (array) => {
//   array.forEach((item, index) => {
//     console.log(`${index + 1} - ${item}`);
//   })
// }

// logItems(["Mango", "Poly", "Ally"]);
// logItems(["1", "2", "3", "4", "5"]);

// const printContacts = (obj) => {
//   const nameArr = obj.names.split(",");
//   const phoneArr = obj.phones.split(",");

//   nameArr.forEach((item, index) => {
//     console.log(`${item} - ${phoneArr[index]}`);

//   })
// }

// const calculateAverage = (...args) => {
//   let total = 0;

//   args.forEach((item) => {
//     total += item;
//   });
//   return total / args.length;
// }

// MAP
// повертає новий масив такої ж довжини
// const getModels = (cars) => {
//   const res = [];

//   cars.forEach((item) => {
//     res.push(item.model);
    // console.log(item.model);
//   })
//   return res;
// }

// const getModels = (cars) => {
//   const res = res.map((item, index, arr) => {
//   console.log(item.model);
//   });
//   return res;
// }

// const getModels = (cars) => {
//   return cars.map(item => item.model);
// }

// console.log(getModels(allCars))

// const makeCarsWithDiscount = (cars, discount) => {
//   return cars.map((car) => {
//     return {
//       ...car,
//       price: car.price * (1 - discount),
//   }
// })
// }
// console.table(makeCarsWithDiscount(allCars, 0.2));
// console.table(makeCarsWithDiscount(allCars, 0.4));

const playerId = "player-3";

const update = (arr, id) => {
  return arr.map(() => {
    if (player.id === id) {
      return {
        ...player,
        timePlayed: player.timePlayed + 100,
      }
    }
    return player;
  })
}
console.log(update(players));

const res = tweets.map(item => item.tags);

console.log(res);