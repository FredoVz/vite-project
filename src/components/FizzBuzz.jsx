export default function FizzBuzz( {latihan} ) {
    const numbers = Array.from({ length: 100 }, (_, i) => i + 1);

    //Pakai for dan if else dan menampilkan dengan console.log 
    /*for (let i = 0; i <= 100; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }*/

    //Pakai for dan ternary operator dan menampilkan dengan console.log 
    /*for (let i = 0; i <= 100; i++) {
        i % 3 === 0 && i % 5 === 0 ? console.log("FizzBuzz") : i % 3 === 0 ? console.log("Fizz") : i % 5 === 0 ? console.log("Buzz") : console.log(i)
    }*/

    switch (latihan) {
    //Fizzbuzz buat belajar menggunakan if else
    case "Fizzbuzz1":
        return (
            <>
                <h1>FizzBuzz</h1>
                <ul>
                    {numbers.map((num) => {
                        let result = num;
                        //Jika dibagi 3 dan 5, tampilkan "FizzBuzz"
                        if(num % 3 === 0 && num % 5 === 0) {
                            result = "FizzBuzz";
                        } 
                        //Jika dibagi 3, tampilkan "Fizz"
                        else if(num % 3 === 0) {
                            result = "Fizz";
                        }
                        //Jika dibagi 5, tampilkan "Buzz"
                        else if(num % 5 === 0) {
                            result = "Buzz";
                        }
                        return <li key={num}>{result}</li>;
                    })}
                </ul>
            </>
        );
    //Fizzbuzz cara cepat menggunakan ternary operator
    case "Fizzbuzz2":
        return (
            <>
                <h1>FizzBuzz</h1>
                <ul>
                    {numbers.map((num) => (
                        <li key={num}>
                            {num % 3 === 0 && num % 5 === 0
                                ? "FizzBuzz"
                                : num % 3 === 0
                                ? "Fizz"
                                : num % 5 === 0
                                ? "Buzz"
                                : num}
                        </li>
                    ))}
                </ul>
            </>
        );
    default:
        return null;
    }
};