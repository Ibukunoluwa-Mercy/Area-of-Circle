function calculateArea() {
    // Get input values from the form
    let radiusInput = document.getElementById("inputRadius").value;
    let piInput = document.getElementById("inputPi").value;

    // Calculate radius squared
    let radiusSquared = radiusInput * radiusInput;
    
    // Calculate area using formula: A = pi * r²
    let area = piInput * radiusSquared;

    // Display the result
    let result = document.getElementById("outputArea");
    result.innerHTML = "Area of Circle: <strong>" + area.toFixed(2) + "</strong> square units";
}
