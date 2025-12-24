const str = 'текст';          // string
const num = 42;               // number
const bool = true;            // boolean
const empty = null;           // null
const notDefined = undefined; // undefined
const obj = { key: 'value' }; // object (ссылочный тип)

const city = {
    name: 'My city',
    population: 8000000
  };
  
  city.name = 'Dzerzhinsk';      // изменение свойства
  city.country = 'RUSSIA';         // добавление свойства
  delete city.population;       // удаление свойства
  
  console.log(city);
