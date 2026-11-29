import { useState } from 'react'

const Button = ({ onClick, text }) => (
  <button className="feedback-button" type="button" onClick={onClick}>
    {text}
  </button>
)

const StatisticLine = ({ text, value }) => (
  <tr>
    <th scope="row">{text}</th>
    <td>{value}</td>
  </tr>
)

const Statistics = ({ good, neutral, bad }) => {
  const all = good + neutral + bad

  if (all === 0) {
    return <p className="empty-state">No feedback given</p>
  }

  const average = (good - bad) / all
  const positive = (good / all) * 100

  return (
    <table className="statistics-table">
      <caption>Feedback statistics</caption>
      <tbody>
        <StatisticLine text="Good" value={good} />
        <StatisticLine text="Neutral" value={neutral} />
        <StatisticLine text="Bad" value={bad} />
        <StatisticLine text="All" value={all} />
        <StatisticLine text="Average" value={average.toFixed(2)} />
        <StatisticLine text="Positive" value={`${positive.toFixed(1)} %`} />
      </tbody>
    </table>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <main className="page-shell">
      <section className="panel">
        <h1>Give feedback</h1>

        <div className="feedback-actions" aria-label="Submit feedback">
          <Button onClick={() => setGood((current) => current + 1)} text="Good" />
          <Button onClick={() => setNeutral((current) => current + 1)} text="Neutral" />
          <Button onClick={() => setBad((current) => current + 1)} text="Bad" />
        </div>

        <h2>Statistics</h2>
        <Statistics good={good} neutral={neutral} bad={bad} />
      </section>
    </main>
  )
}

export default App
