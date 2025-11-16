async function getData() { // Asynchronously fetch data from the Flask backend
  // async = function that returns a promise
  // promise = object representing the eventual completion or failure of an asynchronous operation
  const response = await fetch("http://127.0.0.1:5000/api/hello");
  // await = wait for the promise to resolve -> pauses execution of the async function until the promise is resolved

  return response.json();
}

export default async function Home() { // Designates Home as primary/default export of this file
  const data = await getData(); // Wait for getData to resolve and assign the result to data

  return ( // returns the rendered output in the form of JSX -> aka JavaScript XML (JavaScript syntax extension that looks similar to XML - Extensible Markup Lang or HTML - HyperText Markup Lang)
    <main className="p-8">
      <h1 className="text-3xl font-bold">Next.js + Flask Starter</h1>
      <p className="mt-4">Backend says: {data.message}</p>
    </main>
    // p-8 = padding level 8 -> 2rem (32px)
    // header w/ bold & text size 3 extra large -> 1.875rem (30px)
    // paragrpah w/ margin-top level 4 -> 1rem (16px)
    // gets the message from the backend and displays it -> .message because that is the name of the key in the JSON object returned from the backend
  );
}


// async function getBigQuery(){
//   const response = await fetch("http://127.0.0.1:5000/api/bigquerytest");
//   return response.json();
// }

// export default async function Home(){
//   const bigquery = await getBigQuery();

//   return (
//     <main className="p-8">
//       <h1 className="text-3xl font-bold">Next.js + Flask Google API - BigQuery Example</h1>
//       <p className="mt-4">BigQuery says: {bigquery.result}</p>
//     </main>
//   );
// };



// DO BELOW INSTEAD OF THE GETBIGQUERY ABOVE

// async function getBigQuery(): Promise<{ data: Record<string, any>[] }> {
//   const response = await fetch("http://127.0.0.1:5000/api/bigquerytest");
//   return response.json();
// }

// export default async function Home() {
//   const { data } = await getBigQuery();

//   return (
//     <main className="p-8">
//       <h1 className="text-3xl font-bold">Google API Example</h1>

//       <div className="mt-4 space-y-2">
//         {data.map((row, index) => (
//           <p key={index}>
//             {row.name} – {row.gender}
//           </p>
//         ))}
//       </div>
//     </main>
//   );
// }
