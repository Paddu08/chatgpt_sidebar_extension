document.getElementById("send").addEventListener("click", async () => {
  const prompt = document.getElementById("prompt").value;
  const output = document.getElementById("response");
  output.textContent = "Loading...";

  const apiKey = "YOUR_OPENAI_API_KEY"; 
  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await res.json();
    output.textContent = data.choices?.[0]?.message?.content?.trim() || "No response.";
  } catch (err) {
    output.textContent = "Error: " + err.message;
  }
});
