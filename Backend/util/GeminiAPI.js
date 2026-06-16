import "dotenv/config";

const getGeminiResponse = async(message) => {
const options = {
     method : "POST",
     headers: {
     "Content-Type": "application/json",
  },
body: JSON.stringify({
  contents: [
    {
      parts: [
        {
          text: message
        }
      ]
    }
  ]})
}
  try{
  const response = await fetch( `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.API_KEY}`, options)
  const data = await response.json();
  //console.log(req.body.message);
  // res.send(data);
  console.log("Gemini Response:", data);
  if (data.error) {
  return data.error.message;
}
return data.candidates[0].content.parts[0].text;
  }catch(err){
    console.log(err);
  }
}
export default getGeminiResponse;