import { useState } from 'react'

const anecdotes = [
  'If it hurts, do it more often.',
  'Adding manpower to a late software project makes it later!',
  'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
  'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
  'Premature optimization is the root of all evil.',
  'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
  'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
  'The only way to go fast, is to go well.',
]

const App = () => {
  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(() => Array(anecdotes.length).fill(0))

  const nextAnecdote = () => {
    const randomIndex = Math.floor(Math.random() * anecdotes.length)
    setSelected(randomIndex)
  }

  const voteForSelected = () => {
    setVotes((currentVotes) =>
      currentVotes.map((vote, index) =>
        index === selected ? vote + 1 : vote,
      ),
    )
  }

  const mostVotes = Math.max(...votes)
  const mostVotedIndex = votes.indexOf(mostVotes)

  return (
    <main className="page-shell">
      <section className="panel">
        <h1>Anecdote of the day</h1>

        <blockquote className="anecdote">{anecdotes[selected]}</blockquote>
        <p className="vote-count">
          Has {votes[selected]} vote{votes[selected] === 1 ? '' : 's'}
        </p>

        <div className="actions">
          <button type="button" onClick={voteForSelected}>
            Vote
          </button>
          <button type="button" className="secondary" onClick={nextAnecdote}>
            Next anecdote
          </button>
        </div>

        <section className="most-voted" aria-live="polite">
          <h2>Anecdote with most votes</h2>
          <blockquote>{anecdotes[mostVotedIndex]}</blockquote>
          <p className="vote-count">
            Has {mostVotes} vote{mostVotes === 1 ? '' : 's'}
          </p>
        </section>
      </section>
    </main>
  )
}

export default App
