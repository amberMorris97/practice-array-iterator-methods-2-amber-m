/** Task 1: Using forEach()
 * 1. Create an array of your five favorite cities
 * 2. Use forEach() to log each city name to the console in uppercase
 * 3. Add comments to your code that show the expected output as it would be formatted in the console
 */

let favoriteCities = ["New York", "Los Angeles", "Las Vegas", "Seattle", "Tampa"];

favoriteCities.forEach(city => console.log(city.toUpperCase())); // Output: ["NEW YORK", "LOS ANGELES", "LAS VEGAS", "SEATTLE", "TAMPA"]

/** Task 2: Transforming with map()
 * 1. Create an array called numbers with the numbers 1-5
 * 2. Use map() to create a new array called squares wh ere each number is squared
 * 3. Log the new array
 * 4. Add comments to your code that show the expected output as it would be formatted in the console
 */

let numbers = [1, 2, 3, 4, 5];

let squared = numbers.map(number => number * number);

console.log(squared); // Output: [1, 4, 9, 16, 25];

/** Task 3: Filtering with filter() 
 * 1. Create an array called scores containing the numbers 85, 42, 90, 75, 30, 100
 * 2. Use filter() to create a new array called highScores that contains only scores greater than or equal to 80
 * 3. Log the new array
 * 4. Add comments to your code that show the expected output as it would be formatted in the console
*/

let scores = [85, 42, 90, 75, 30, 100];

let highScores = scores.filter(score => score >= 80);

console.log(highScores); // Output: [85, 90, 100];

/** Task 4: Finding with find() and findIndex() 
 * 1. Create an array called favoriteFood that contains a list of your favorite dishes
 * 2. Use find() to locate the first food with more than 4 letters
 * 3. Use findIndex() to find the index of that food
 * 4. Log each of these results 
 * 5. Add comments to your code that show the expected output as it would be formatted in the console
*/

let favoriteFood = ["French Toast", "Cheeseburger", "Philly Cheesesteak", "Pizza", "Maduros"];

let foodMoreThanFour = favoriteFood.find(food => food.length > 4);
console.log(foodMoreThanFour); // Output: "French Toast"

let foodIndex = favoriteFood.findIndex(food => food === foodMoreThanFour);
console.log(foodIndex); // Output: 0


/** Task 5: Checking conditions with some() and every()
 * 1. Create an array called temperatures that contains a list of 5 temperatures
 * 2. Use some to check whether any temperatures are above 90 degrees 
 * 3. Use every() to check if all temperatures are above 50 degrees
 * 4. Log the results as a single array
 * 5. Add comments to your code that show the expected output as it would be formatted in the console
 */

let temperatures = [54, 62, 75, 70, 50];

let above90 = temperatures.some(temp => temp > 90);

let above50 = temperatures.every(temp => temp > 50);

console.log([above90, above50]); // Output: [false, false];

/** Task 6: Reducing with reduce()
 * 1. Decide on a total budget for birthday gifts
 * 2. Create an array called prices that contains the price of 4 items you would like to purchase as gifts
 * 3. Use reduce() to subtract each item's price from your total budget
 * 4. Log the results
 * 5. Add comments to your code that show the expected output as it would be formatted in the console
 */

let budget = 200;
let prices = [99.99, 24.99, 49.95, 9.99];

let results = prices.reduce((total, price) => {
  return total - price;
}, budget);

console.log(Math.round(results)); // Output: 15

