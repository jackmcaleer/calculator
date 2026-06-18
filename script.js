        function add(x, y){

            let sum = x + y;

            console.log(sum);

            return sum;
            

        };

        function subtract(x, y){

            let difference = x - y;

            return difference;

        };

        function multiply(x, y){

            let product = x * y;

            return product;

        };

        function divide(x, y){

            let quotient = x / y;

            return quotient;

        };


        function operate(str, operation){


             let strArray = str.split(/[\+\-\*\/]/);
             

             let intArray = strArray.map(Number);
             


                if(operation == "add"){

                    return add(intArray[0], intArray[1]);

                }

                else if(operation == "subtract"){

                    return subtract(intArray[0], intArray[1]);

                }

                else if(operation == "multiply"){

                    return multiply(intArray[0], intArray[1]);
                    
                }

                else if(operation == "divide"){

                    return divide(intArray[0], intArray[1]);
                    
                }



            



        }

        const clearBtn = document.querySelector('.clear');
        const result = document.querySelector('.result');
        const equalBtn = document.querySelector('.equal');



       

    
        clearBtn.addEventListener("click", (event) => {

            event.preventDefault();

            

            let btnValue = clearBtn.value;
            result.innerHTML = btnValue;

            
        });

                document.addEventListener("click", (event) => {

                event.preventDefault();

                if(event.target.classList.contains("num")){

                     

                    let btnValue =  event.target.value;

                    if(result.innerHTML == 0){
                        result.innerHTML = btnValue;    
                    }
                    else { 
                
                        result.innerHTML += btnValue;
                    }


                }                
            
        });



           document.addEventListener("click", (event) => {

                event.preventDefault();

                if(event.target.classList.contains("op")){



                if(result.innerHTML.includes("+")){

                    result.innerHTML = operate(result.innerHTML, "add");
                    

                }

                else if(result.innerHTML.includes("-")){

                    result.innerHTML = operate(result.innerHTML, "subtract");
                    

                }

                else if(result.innerHTML.includes("*")){

                    result.innerHTML = operate(result.innerHTML, "multiply");
                    
                }

                else if(result.innerHTML.includes("/")){

                    result.innerHTML = operate(result.innerHTML, "divide");
                    
                }
                     

                    let btnValue =  event.target.value; 
                
                    result.innerHTML += btnValue;
                    

                }                
            
        });

            equalBtn.addEventListener("click", (event) => {

                event.preventDefault();

                

                if(result.innerHTML.includes("+")){

                    result.innerHTML = operate(result.innerHTML, "add");
                    console.log(result.innerHTML);

                }

                else if(result.innerHTML.includes("-")){

                    result.innerHTML = operate(result.innerHTML, "subtract");
                    console.log(result.innerHTML);

                }

                else if(result.innerHTML.includes("*")){

                    result.innerHTML = operate(result.innerHTML, "multiply");
                    
                }

                else if(result.innerHTML.includes("/")){

                    result.innerHTML = operate(result.innerHTML, "divide");
                    
                }
        
            
        });