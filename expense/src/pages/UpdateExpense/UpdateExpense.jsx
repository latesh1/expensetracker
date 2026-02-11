import React from 'react'

const UpdateExpense = () => {
  return (
    <div>
      <h1>Update Expense</h1>
      <p>Expense Name:</p>
      <input type="text" />
      <p>Amount:</p>
      <input type="text" />
      <p>Date</p>
       <input type="text" />
      <p>Description</p>
      <input type="text" />
      <button>Update expense</button>
    </div>
  )
}

export default UpdateExpense
