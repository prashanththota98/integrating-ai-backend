// import fetch from "node-fetch";

// export const callOpenAI = async (message) => {
//   try {
//     const response = await fetch("https://api.openai.com/v1/chat/completions", {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         model: "gpt-3.5-turbo", // You can also use "gpt-4" if you have access
//         messages: [{ role: "user", content: message }],
//       }),
//     });

//     // Check if response is successful (status 200)
//     if (!response.ok) {
//       console.error("OpenAI API returned an error. Status:", response.status);
//       const errorDetails = await response.json();
//       console.error("OpenAI API Error Details:", errorDetails);
//       throw new Error(`OpenAI API error: ${errorDetails.error.message}`);
//     }

//     const data = await response.json();

//     // Log the response for debugging
//     console.log("OpenAI Response:", data);

//     // Check for the expected response structure
//     if (!data.choices || data.choices.length === 0) {
//       console.error("Error: No choices returned by OpenAI.");
//       throw new Error("No valid 'choices' in the OpenAI response.");
//     }

//     // Return the response from AI
//     return data.choices[0].message.content;
//   } catch (err) {
//     console.error("Error in callOpenAI:", err.message);
//     throw err; // Re-throw the error to be handled by the controller
//   }
// };

// import fetch from "node-fetch";

// export const callOpenAI = async (message) => {
//   try {
//     const response = await fetch("https://api.openai.com/v1/chat/completions", {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         model: "gpt-3.5-turbo", // You can also use "gpt-4" if you have access
//         messages: [{ role: "user", content: message }],
//       }),
//     });

//     // Check the status code of the response to ensure it's 200
//     if (!response.ok) {
//       console.error(
//         "Error: Unable to connect to OpenAI. Status:",
//         response.status
//       );
//       throw new Error(`OpenAI API returned status ${response.status}`);
//     }

//     const data = await response.json();

//     // Log the full OpenAI response for debugging
//     console.log("OpenAI Response:", data);

//     // If there's an error in the response from OpenAI
//     if (data.error) {
//       console.error("OpenAI Error:", data.error);
//       throw new Error(`OpenAI error: ${data.error.message}`);
//     }

//     // If 'choices' is empty or undefined
//     if (!data.choices || data.choices.length === 0) {
//       console.error("Error: No choices returned by OpenAI.");
//       throw new Error("No valid 'choices' in the OpenAI response.");
//     }

//     // Return the AI's message content
//     return data.choices[0].message.content;
//   } catch (err) {
//     console.error("Error in callOpenAI:", err);
//     throw err; // Re-throw the error to be handled by the controller
//   }
// };

// import fetch from "node-fetch";

// export const callOpenAI = async (message) => {
//   const response = await fetch("https://api.openai.com/v1/chat/completions", {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       model: "gpt-4",
//       messages: [{ role: "user", content: message }],
//     }),
//   });

//   const data = await response.json();
//   if (data && data.choices && data.choices.length > 0) {
//     return data.choices[0].message.content;
//   } else {
//     throw new Error("No response from OpenAI or choices is empty");
//   }
// };

import fetch from "node-fetch";

/**
 * callOpenAI
 * Sends a message to the OpenAI Chat Completions API
 * @param {string} message - User message to send to AI
 * @returns {string} AI response
 */
export const callOpenAI = async (message) => {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not set in environment variables");
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo", // or "gpt-4" if you have access
        messages: [{ role: "user", content: message }],
      }),
      timeout: 10000, // optional: 10 seconds timeout for network requests
    });

    if (!response.ok) {
      // Extract error details if available
      let errorDetails;
      try {
        errorDetails = await response.json();
      } catch (e) {
        errorDetails = { error: { message: "Unknown error" } };
      }

      console.error("OpenAI API error:", response.status, errorDetails);
      throw new Error(`OpenAI API error: ${errorDetails.error.message}`);
    }

    const data = await response.json();

    if (!data.choices || data.choices.length === 0) {
      console.error("OpenAI returned no choices:", data);
      throw new Error("No valid choices returned from OpenAI");
    }

    return data.choices[0].message.content;
  } catch (err) {
    console.error("Error in callOpenAI:", err.message);
    throw err; // Propagate to controller/global error handler
  }
};
