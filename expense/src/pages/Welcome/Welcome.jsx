import React from 'react'
import { Link } from 'react-router-dom'

const Welcome = () => {
  return (
    <div className='welcome'>
      <p>Welcome to Expense Tracker</p>

      <div className='welcomepara'>
        <Link to="/newexpense">
          <h1>Add Expense</h1>
        </Link>

        <h1>Expense List</h1>
      </div>

      <p>
        Track and manage your expenses effectively. Use the navigation links
        to add new expenses or view your expense history.
      </p>
    </div>
  )
}

export default Welcome
