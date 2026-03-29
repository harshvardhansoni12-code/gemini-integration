// // app/page.js or a client component

// "use client";

// import { useState } from "react";

// export default function Home() {
//   const [output, setOutput] = useState("");
//   const [loading, setLoading] = useState(false);

//   const generateText = async (prompt) => {
//     setLoading(true);
//     try {
//       const response = await fetch("/api/generate", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ prompt }),
//       });

//       if (!response.ok) {
//         throw new Error("API call failed");
//       }

//       const data = await response.json();
//       setOutput(data.output);
//     } catch (error) {
//       console.error("Error:", error);
//       setOutput("Error generating content.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <button onClick={() => generateText("Write a quote of the day.")} disabled={loading}>
//         {loading ? "Generating..." : "Generate Quote"}
//       </button>
//       <p>{output}</p>
//     </div>
//   );
// }
