//მეგობრების რესტორნის ანგარიშის განაწილება


const billText = "250";
const friends = 8;
const wallet = 35;
  
const bill = Number (billText); //ტექსტი გადავაქციე რიცხვად


const leftOver = bill % friends; // გამოვიყენე % ლუწი თუ კენტი რიცხვის გასაგებად
const share = (bill - leftOver)/ friends;
console.log (`თითოეული იხდის: ${share} , დარჩენილი თანხაა : ${leftOver}`);
 
const isEven = friends % 2 === 0 
console.log (isEven ? "მეგობრების რაოდენობა ლუწია" : "მეგობრების რაოდენობა კენტია");
   
const canPay = wallet >= bill && bill > 0 ;
const isEnougt = wallet >= bill || wallet >= share;

console.log ( "თანხა საკმარისია: ", canPay) ;
console.log (isEnougt ? "თანხა საკმარისია" : "თანხა საკმარისი არ არის");
 
console.log (Number("ten")); // NaN