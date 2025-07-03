export const formStyles = `
.custom-form-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 30px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.form-progress {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  position: relative;
}

.form-progress::before {
  content: '';
  position: absolute;
  height: 2px;
  background: #e0e0e0;
  width: 100%;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1;
}

.step {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #fff;
  border: 2px solid #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 2;
  transition: all 0.3s ease;
  color: #555; /* Default color for step numbers */
}

.step span {
  position: absolute;
  top: 45px;
  font-size: 14px;
  white-space: nowrap;
  color: #333; /* Explicitly set color for step labels */
}

.step.active {
  border-color: #3498db;
  background: #3498db;
  color: white;
}

/* Step labels should always be visible and have consistent color */
.step.active span {
  color: #333; /* Keep the span color consistent even when step is active */
}

.step-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 25px;
}

.form-step {
  display: none;
  animation: fadeIn 0.5s;
}

.form-step.active {
  display: block;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.step-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
}

button {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
}

.prev-step-btn {
  background: #f1f1f1;
  color: #333;
}

.next-step-btn, .submit-btn {
  background: #3498db;
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
}

.prev-step-btn:hover {
  background-color: #e0e0e0;
}

.next-step-btn:hover, .submit-btn:hover {
  background-color: #2980b9;
}

/* Error styling */
.form-group input.error,
.form-group textarea.error,
.form-group select.error {
  border-color: #e74c3c;
}

.error-message {
  color: #e74c3c;
  font-size: 14px;
  margin-top: 5px;
}

/* Toast notifications */
.toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 15px 25px;
  border-radius: 4px;
  color: white;
  font-size: 16px;
  z-index: 9999;
  transform: translateY(20px);
  opacity: 0;
  transition: all 0.3s;
}

.toast.show {
  transform: translateY(0);
  opacity: 1;
}

.toast.success {
  background-color: #2ecc71;
}

.toast.error {
  background-color: #e74c3c;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .custom-form-container {
    padding: 20px;
  }
  
  .step {
    width: 35px;
    height: 35px;
    margin: 0 10px;
  }
  
  .step span {
    font-size: 12px;
    bottom: -22px;
  }
  
  button {
    padding: 10px 18px;
    font-size: 14px;
  }
}
`
