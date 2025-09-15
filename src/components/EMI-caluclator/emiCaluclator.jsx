// import { useState } from "react";

// export function EmiCalculator(){

//     const[amount,setAmount]=useState(100000);
//     const[years,setYears] =useState(1);
//     const[rate,setRate]=useState(10.9);
//     const[emi, setEmi] = useState(0);


//     function handleAmount(e){
//          setAmount(e.target.value);
//         //  console.log(amount);
//     }

//     function handleYears(e){
//         setYears(e.target.value);
//     }

//     function handleRate(e){
//         setRate(e.target.value);
//     }

//     // EMI is calculated using the formula: P x R x (1+R)^N] / [(1+R)^N-1]
 
// //     function caluclateClick(){
// //     var P = parseInt(amount);
// //     var R = parseFloat(rate/12/100);
// //     var N =parseInt(years*12);

// //     // var result = P*R*(Math.pow(1+R,N)/(Math.pow(1+R,N)))-1;
// //           var EMI = P * R * (Math.pow(1+R, N)) / (Math.pow(1+R,N))- 1;
// //     console.log(EMI,'hhhhhhhhhhhhh')
// //     setEmi(EMI)
// // }

// function caluclateClick() {
//   const P = parseFloat(amount);
//   const R = parseFloat(rate) / 12 / 100; // Monthly interest rate
//   const N = parseInt(years * 12);        // Number of monthly installments

//   if (R === 0) {
//     setEmi(P / N); // No interest case
//     return;
//   }

//   const emiValue = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
//   setEmi(emiValue);
// }

//     return(
//         <div className="container-fluid" style={{height:'100vh'}}>

//             <h1 className="text-center mt-2 p-3 bg-dark text-white">EMI caluclator</h1>
             
//              <div className="row ">

//                 <div className="col">
//                         Loan Amount &#8377; <input type="text"  value={amount} onChange={handleAmount}  />
                      
//                 </div>

//                    <div className="col">
//                         For <input type="text" value={years}  size="5"  onChange={handleYears} /> Years
                       
//                 </div>

//                    <div className="col">
//                         Interest Rate  <input type="text"   value={rate}  onChange={handleRate} /> %

                      
//                 </div>
                
//              </div>


//             <div className="row mt-4">
               
//                <div className="col">
//                     <input type="range" onChange={handleAmount} value={amount} className="form-range" step="1000"  min="100000" max="1000000" />
//                      <div>
//                          <span>&#8377; 100000</span>
//                         <span className="float-end"> &#8377; 1000000</span>
//                        </div>
//                </div>

//                <div className="col">
//                     <input type="range"className="form-range"  value={years}  onChange={handleYears} step="1" size="5" min="1" max="5" />
//                      <div>
//                             <span>1 Year</span>
//                             <span className="float-end">5 Year</span>
//                         </div>
//                </div>


//                <div className="col">
//                     <input type="range" className="form-range" value={rate}  onChange={handleRate} step="0.01"  min="10.1" max="21" />
//                      <div>
//                             <span>10.9%</span>
//                             <span className="float-end"> 21%</span>
//                         </div>
//                </div>
                
//             </div>


//             <div className="row text-end my-4">
//                <div className="col">
//                  <button onClick={caluclateClick} className="btn btn-primary">Caluclate</button>
//                </div>
//             </div>

            
//             {/* <h1> {emi}</h1> */}

//               <div>Your montly EMI is <span className="fs-3 fw-bold">{Math.round(emi).toLocaleString('en-in', {style: 'currency', currency: 'INR'})}</span> for next {years * 12} months </div>

//         </div>
//     )
// }

import { useState } from "react";

export function EmiCalculator() {
  const [amount, setAmount] = useState(100000);
  const [years, setYears] = useState(1);
  const [rate, setRate] = useState(10.9);
  const [emi, setEmi] = useState(0);

  function handleAmount(e) {
    setAmount(e.target.value);
  }

  function handleYears(e) {
    setYears(e.target.value);
  }

  function handleRate(e) {
    setRate(e.target.value);
  }

  function caluclateClick() {
    const P = parseFloat(amount);
    const R = parseFloat(rate) / 12 / 100; // Monthly interest rate
    const N = parseInt(years) * 12; // Total months
     const numerator = P * R * Math.pow(1 + R, N);
      const denominator = Math.pow(1 + R, N) - 1;
      const calculatedEmi = numerator / denominator;
      setEmi(calculatedEmi);

    // if (R === 0) {
    //   // If interest rate is 0
    //   setEmi(P / N);
    // } else {
    //   const numerator = P * R * Math.pow(1 + R, N);
    //   const denominator = Math.pow(1 + R, N) - 1;
    //   const calculatedEmi = numerator / denominator;
    //   setEmi(calculatedEmi);
    // }
  }

  return (
    <div className="container-fluid" style={{ height: "100vh" }}>
      <h1 className="text-center mt-2 p-3 bg-dark text-white">EMI Calculator</h1>

      <div className="row">
        <div className="col">
          Loan Amount ₹
          <input type="number" value={amount} onChange={handleAmount} />
        </div>

        <div className="col">
          For
          <input type="number" value={years} size="5" onChange={handleYears} /> Years
        </div>

        <div className="col">
          Interest Rate
          <input type="number" value={rate} onChange={handleRate} /> %
        </div>
      </div>

      <div className="row mt-4">
        <div className="col">
          <input
            type="range"
            onChange={handleAmount}
            value={amount}
            className="form-range"
            step="1000"
            min="100000"
            max="1000000"
          />
          <div>
            <span>₹ 100000</span>
            <span className="float-end">₹ 1000000</span>
          </div>
        </div>

        <div className="col">
          <input
            type="range"
            className="form-range"
            value={years}
            onChange={handleYears}
            step="1"
            min="1"
            max="5"
          />
          <div>
            <span>1 Year</span>
            <span className="float-end">5 Years</span>
          </div>
        </div>

        <div className="col">
          <input
            type="range"
            className="form-range"
            value={rate}
            onChange={handleRate}
            step="0.1"
            min="10.1"
            max="21"
          />
          <div>
            <span>10.1%</span>
            <span className="float-end">21%</span>
          </div>
        </div>
      </div>

      <div className="row text-end my-4">
        <div className="col">
          <button onClick={caluclateClick} className="btn btn-primary btn btn-ou">
            Calculate
          </button>
        </div>
      </div>

      <div>
        Your monthly EMI is{" "}
        <span className="fs-3 fw-bold">
          {emi > 0
            ? emi.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 2,
              })
            : "₹0.00"}
        </span>{" "}
        for next {years * 12} months
      </div>
    </div>
  );
}
