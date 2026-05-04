document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("chat-toggle").addEventListener("click", () => {
        const box = document.getElementById("chatbox");
        box.style.display = box.style.display === "none" ? "block" : "none";
    });
});

async function askAI() {
    const input = document.getElementById("chat-input").value;

    document.getElementById("chat-response").innerText = "Thinking... 🤔";

    try {
        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=AIzaSyD_9mhkAB9zZN_phi2VM5iMi9WGCdW4S-U",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [{ text: input }]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        document.getElementById("chat-response").innerText =
            data.candidates?.[0]?.content?.parts?.[0]?.text || "No response 😅";

    } catch (err) {
        document.getElementById("chat-response").innerText = "Error 😢";
    }
}