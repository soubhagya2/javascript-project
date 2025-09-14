let currentUnit = 'metric';

    function toggleUnit(unit) {
      currentUnit = unit;
      const metricBtn = document.getElementById('metric-btn');
      const imperialBtn = document.getElementById('imperial-btn');
      const heightInput = document.getElementById('height-input');
      const weightInput = document.getElementById('weight');

      if (unit === 'metric') {
        metricBtn.classList.add('active');
        imperialBtn.classList.remove('active');
        weightInput.placeholder = 'Weight in kg';
        heightInput.innerHTML = '<input type="number" id="height" class="form-control" step="0.01" min="0.3" placeholder="Height in meters" required>';
      } else {
        imperialBtn.classList.add('active');
        metricBtn.classList.remove('active');
        weightInput.placeholder = 'Weight in lbs';
        heightInput.innerHTML = `
          <div class="input-row">
            <input type="number" id="feet" class="form-control" min="1" max="8" placeholder="Feet" required style="margin-bottom: 0;">
            <input type="number" id="inches" class="form-control" min="0" max="11" placeholder="Inches" required style="margin-bottom: 0;">
          </div>
        `;
      }
    }

    function calculateBMI() {
      const fullName = document.getElementById('fullName').value.trim();
      const weight = parseFloat(document.getElementById('weight').value);
      const age = parseFloat(document.getElementById('age').value);
      const gender = document.getElementById('gender').value;
      let height;

      // Validation
      if (!fullName) {
        alert('Please enter your full name!');
        return;
      }

      if (!gender) {
        alert('Please select your gender!');
        return;
      }

      if (!age || age < 1 || age > 150) {
        alert('Please enter a valid age between 1 and 150!');
        return;
      }

      if (currentUnit === 'metric') {
        height = parseFloat(document.getElementById('height').value);
        if (!weight || !height || weight <= 0 || height <= 0) {
          alert('Please enter valid positive numbers for weight and height!');
          return;
        }
        if (height > 3) {
          alert('Height seems too high! Please enter height in meters (e.g., 1.75 for 175cm)');
          return;
        }
        var bmi = weight / (height * height);
      } else {
        const feet = parseFloat(document.getElementById('feet').value) || 0;
        const inches = parseFloat(document.getElementById('inches').value) || 0;
        
        if (feet < 1 || inches < 0 || inches > 11) {
          alert('Please enter valid height values!');
          return;
        }
        
        height = (feet * 12 + inches);
        if (!weight || !height || weight <= 0 || height <= 0) {
          alert('Please enter valid positive numbers for weight and height!');
          return;
        }
        var bmi = (weight / (height * height)) * 703;
      }

      // Show personalized results
      showResult(bmi, fullName, age, gender);
      moveNeedle(bmi);
    }

    function showResult(bmi, name, age, gender) {
      const resultDiv = document.getElementById('result');
      const bmiValue = document.getElementById('bmi-value');
      const bmiCategory = document.getElementById('bmi-category');

      bmiValue.textContent = `${name}'s BMI: ${bmi.toFixed(1)}`;

      let category, categoryClass, healthAdvice;
      
      if (bmi < 18.5) {
        category = 'Underweight';
        categoryClass = 'underweight';
        healthAdvice = getHealthAdvice('underweight', age, gender);
      } else if (bmi < 25) {
        category = 'Normal Weight';
        categoryClass = 'normal';
        healthAdvice = getHealthAdvice('normal', age, gender);
      } else if (bmi < 30) {
        category = 'Overweight';
        categoryClass = 'overweight';
        healthAdvice = getHealthAdvice('overweight', age, gender);
      } else {
        category = 'Obese';
        categoryClass = 'obese';
        healthAdvice = getHealthAdvice('obese', age, gender);
      }

      bmiCategory.innerHTML = `
        <strong>${category}</strong><br>
        <small style="font-weight: normal; font-size: 0.9em; line-height: 1.4; display: block; margin-top: 8px;">
          ${healthAdvice}
        </small>
      `;
      bmiCategory.className = `bmi-category ${categoryClass}`;
      resultDiv.style.display = 'block';

      // Scroll to result on mobile
      if (window.innerWidth <= 768) {
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    function getHealthAdvice(category, age, gender) {
      const adviceMap = {
        underweight: {
          general: "Consider consulting a healthcare provider about healthy weight gain strategies. Focus on nutrient-dense foods and strength training.",
          young: "Ensure adequate nutrition for growth and development. Consider speaking with a nutritionist.",
          older: "Maintain muscle mass with protein-rich foods and light exercise. Consult your doctor about appropriate weight goals."
        },
        normal: {
          general: "Excellent! Maintain your healthy weight with balanced nutrition and regular physical activity.",
          young: "Great job! Continue healthy eating habits and stay active to maintain this healthy weight.",
          older: "Well done! Keep up regular exercise and balanced nutrition to maintain your health."
        },
        overweight: {
          general: "Consider lifestyle changes including portion control, increased physical activity, and consulting a healthcare provider.",
          young: "Focus on developing healthy habits now - regular exercise and balanced meals can help achieve a healthier weight.",
          older: "Gradual weight loss through moderate exercise and dietary changes can significantly improve health outcomes."
        },
        obese: {
          general: "Strongly consider consulting a healthcare provider for a comprehensive weight management plan.",
          young: "It's important to address this early. Seek professional guidance for safe and effective weight management.",
          older: "Medical supervision is recommended for weight management. Even modest weight loss can greatly benefit your health."
        }
      };

      const ageGroup = age < 25 ? 'young' : age > 60 ? 'older' : 'general';
      return adviceMap[category][ageGroup];
    }

    function moveNeedle(bmi) {
      const minBMI = 0;
      const maxBMI = 40;
      const clampedBMI = Math.max(minBMI, Math.min(maxBMI, bmi));
      const angle = ((clampedBMI - minBMI) / (maxBMI - minBMI)) * 180 - 90;
      
      // Smooth animation
      const needle = document.getElementById('needle');
      needle.style.transform = `translateX(-50%) rotate(${angle}deg)`;
    }

    function clearForm() {
      // Confirm before clearing if form has data
      const hasData = document.getElementById('fullName').value || 
                     document.getElementById('weight').value || 
                     document.getElementById('age').value;
      
      if (hasData) {
        if (!confirm('Are you sure you want to clear all data?')) {
          return;
        }
      }

      document.getElementById('bmiForm').reset();
      document.getElementById('result').style.display = 'none';
      document.getElementById('needle').style.transform = 'translateX(-50%) rotate(-90deg)';
      
      // Reset to metric units
      if (currentUnit !== 'metric') {
        toggleUnit('metric');
      }
    }

    // Form validation on input
    document.addEventListener('DOMContentLoaded', function() {
      // Add input validation
      const inputs = document.querySelectorAll('input[required], select[required]');
      inputs.forEach(input => {
        input.addEventListener('blur', validateInput);
        input.addEventListener('input', clearValidation);
      });

      // Initialize needle position
      document.getElementById('needle').style.transform = 'translateX(-50%) rotate(-90deg)';
    });

    function validateInput(event) {
      const input = event.target;
      const value = input.value.trim();
      
      if (!value) {
        input.style.borderColor = '#e74c3c';
        input.style.backgroundColor = '#ffeaea';
      } else if (input.type === 'number') {
        const num = parseFloat(value);
        const min = parseFloat(input.min);
        const max = parseFloat(input.max);
        
        if (isNaN(num) || (min && num < min) || (max && num > max)) {
          input.style.borderColor = '#e74c3c';
          input.style.backgroundColor = '#ffeaea';
        } else {
          input.style.borderColor = '#27ae60';
          input.style.backgroundColor = '#eafaf1';
        }
      } else {
        input.style.borderColor = '#27ae60';
        input.style.backgroundColor = '#eafaf1';
      }
    }

    function clearValidation(event) {
      const input = event.target;
      if (input.style.borderColor === 'rgb(231, 76, 60)') { // if red
        input.style.borderColor = '';
        input.style.backgroundColor = '';
      }
    }

    // Prevent form submission on Enter key in individual inputs
    document.addEventListener('keypress', function(event) {
      if (event.key === 'Enter' && event.target.tagName !== 'BUTTON') {
        event.preventDefault();
        // Focus next input or submit if it's the last one
        const inputs = Array.from(document.querySelectorAll('input, select'));
        const currentIndex = inputs.indexOf(event.target);
        if (currentIndex < inputs.length - 1) {
          inputs[currentIndex + 1].focus();
        } else {
          calculateBMI();
        }
      }
    });