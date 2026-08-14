import { useState } from "react";
import "./Form.css";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");
  const [gender, setGender] = useState("");
  const [message, setMessage] = useState("");
  const [agree, setAgree] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (!agree) {
      alert("Please agree to the terms and conditions");
      return;
    }

    console.log("Student Form Submitted");

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Age:", age);
    console.log("Course:", course);
    console.log("Gender:", gender);
    console.log("Message:", message);

    alert(`Welcome ${name}! Your registration is successful.`);
  }

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>

        <h1>Student Registration</h1>

        {/* Name */}
        <label>Full Name</label>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Email */}
        <label>Email</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Age */}
        <label>Age</label>

        <input
          type="number"
          placeholder="Enter your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        {/* Course */}
        <label>Course</label>

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="">Select course</option>
          <option value="BCA">BCA</option>
          <option value="BBA">BBA</option>
          <option value="BCom">BCom</option>
        </select>

        {/* Gender */}
        <label>Gender</label>

        <div className="gender">
          <label>
            <input
              type="radio"
              value="Male"
              checked={gender === "Male"}
              onChange={(e) => setGender(e.target.value)}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              value="Female"
              checked={gender === "Female"}
              onChange={(e) => setGender(e.target.value)}
            />
            Female
          </label>
        </div>

        {/* Message */}
        <label>Address </label>

        <textarea
          placeholder="Enter your address"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        {/* Checkbox */}
        <label className="agree">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />

          I agree to the terms and conditions
        </label>

        {/* Submit */}
        <button type="submit">
          Register Student
        </button>

      </form>
    </div>
  );
}

export default Form;