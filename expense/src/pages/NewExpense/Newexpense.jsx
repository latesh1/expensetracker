import React, { useState } from 'react'

const Newexpense = () => {

  const [expense, setExpense] = useState({
    userId: "",
    expenseName: "",
    amount: "",
    date: "",
    description: ""
  });

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value
    });
  };

  const handleAddExpense = async () => {
    const response = await fetch("http://localhost:5000/expenses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(expense)
    });

    const data = await response.json();
    alert(data.message);
  };

  return (
    <div>
      <h1>Add New Expense</h1>

      <p>User ID:</p>
      <input name="userId" onChange={handleChange} />

      <p>Expense Name:</p>
      <input name="expenseName" onChange={handleChange} />

      <p>Amount:</p>
      <input name="amount" type="number" onChange={handleChange} />

      <p>Date:</p>
      <input name="date" type="date" onChange={handleChange} />

      <p>Description:</p>
      <input name="description" onChange={handleChange} />

      <button onClick={handleAddExpense}>Add Expense</button>
    </div>
  )
}

export default Newexpense
