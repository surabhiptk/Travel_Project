const travelDestinations = [
    { name: "Bali, Indonesia", type: "beach", info: "Famous for its forested volcanic mountains and iconic rice paddies." },
    { name: "Swiss Alps", type: "mountain", info: "The highest and most extensive mountain range system in Europe." },
    { name: "Paris, France", type: "city", info: "Known as the city of light and famous for the Eiffel Tower." },
    { name: "Bora Bora", type: "beach", info: "Known for its turquoise waters and coral reefs." }
];

function searchPlace() {
    const userInput = document.getElementById('destination').value.toLowerCase();
    const resultDiv = document.getElementById('results');
    resultDiv.innerHTML = ""; // Clear old results

    const filteredResults = travelDestinations.filter(place => 
        place.type.includes(userInput) || place.name.toLowerCase().includes(userInput)
    );

    if (filteredResults.length > 0) {
        filteredResults.forEach(place => {
            resultDiv.innerHTML += `
                <div class="card">
                    <h3>${place.name}</h3>
                    <p>${place.info}</p>
                    <button style="background-color:#2980b9;">Learn More</button>
                </div>
            `;
        });
    } else {
        resultDiv.innerHTML = "<p>No destinations found. Try searching for 'Beach' or 'Mountain'.</p>";
    }
}