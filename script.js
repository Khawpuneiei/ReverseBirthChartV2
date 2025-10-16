document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('predictionForm');
  const resultsSection = document.getElementById('results');
  const resultsTableBody = document.querySelector('#resultsTable tbody');

  // Handle form submission
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const personalityInput = document.getElementById('personality');
    const personality = personalityInput.value.trim();

    // Validate input
    if (!personality) {
      alert('Please enter some personality traits!');
      personalityInput.focus();
      return;
    }

    // Generate predictions based on the personality string
    const predictions = predictStarPositions(personality);

    // Clear any previous results
    resultsTableBody.innerHTML = '';

    // Populate results into the table
    predictions.forEach(prediction => {
      const row = document.createElement('tr');
      const signCell = document.createElement('td');
      const positionCell = document.createElement('td');

      signCell.textContent = prediction.sign;
      positionCell.textContent = `${prediction.position.toFixed(2)}°`;

      row.appendChild(signCell);
      row.appendChild(positionCell);
      resultsTableBody.appendChild(row);
    });

    // Show results section
    resultsSection.classList.remove('hidden');
  });

  /**
   * Predict star positions based on a personality description.
   * This algorithm is purely illustrative and not based on real astrological calculations.
   *
   * @param {string} personality - The personality description entered by the user.
   * @returns {Array<{sign: string, position: number}>}
   */
  function predictStarPositions(personality) {
    // List of zodiac signs in order
    const zodiacSigns = [
      'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
      'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
    ];

    // Calculate a numeric value from the personality string
    let codeSum = 0;
    for (let i = 0; i < personality.length; i++) {
      codeSum += personality.charCodeAt(i);
    }

    // Determine an offset (0 to < 30) based on the sum of character codes
    const offset = codeSum % 30;

    // Generate the predicted positions for each zodiac sign
    return zodiacSigns.map((sign, index) => {
      const basePosition = index * 30; // base positions (e.g., Aries starts at 0°, Taurus at 30°, etc.)
      let position = basePosition + offset;
      // Wrap around if position goes beyond 360°
      if (position >= 360) {
        position -= 360;
      }
      return { sign, position };
    });
  }
});
