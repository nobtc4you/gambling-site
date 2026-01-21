import { useState, useCallback } from 'react'
import './SlotMachine.css'

const SYMBOLS = ['🍒', '🍋', '🍊', '💎', '7️⃣']
const SYMBOL_VALUES = {
  '🍒': 2,
  '🍋': 3,
  '🍊': 4,
  '💎': 5,
  '7️⃣': 10
}

const BET_OPTIONS = [1, 5, 10, 25, 50]

function SlotMachine() {
  const [coins, setCoins] = useState(100)
  const [bet, setBet] = useState(5)
  const [grid, setGrid] = useState([
    ['🍒', '🍋', '🍊'],
    ['💎', '7️⃣', '🍒'],
    ['🍋', '🍊', '💎']
  ])
  const [spinning, setSpinning] = useState(false)
  const [lastWin, setLastWin] = useState(0)
  const [winningCells, setWinningCells] = useState([])
  const [message, setMessage] = useState('Good luck!')

  const getRandomSymbol = () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]

  const checkWins = useCallback((newGrid) => {
    const wins = []
    let totalMultiplier = 0

    // Check rows
    for (let row = 0; row < 3; row++) {
      if (newGrid[row][0] === newGrid[row][1] && newGrid[row][1] === newGrid[row][2]) {
        wins.push([[row, 0], [row, 1], [row, 2]])
        totalMultiplier += SYMBOL_VALUES[newGrid[row][0]]
      }
    }

    // Check columns
    for (let col = 0; col < 3; col++) {
      if (newGrid[0][col] === newGrid[1][col] && newGrid[1][col] === newGrid[2][col]) {
        wins.push([[0, col], [1, col], [2, col]])
        totalMultiplier += SYMBOL_VALUES[newGrid[0][col]]
      }
    }

    // Check diagonals
    if (newGrid[0][0] === newGrid[1][1] && newGrid[1][1] === newGrid[2][2]) {
      wins.push([[0, 0], [1, 1], [2, 2]])
      totalMultiplier += SYMBOL_VALUES[newGrid[1][1]]
    }
    if (newGrid[0][2] === newGrid[1][1] && newGrid[1][1] === newGrid[2][0]) {
      wins.push([[0, 2], [1, 1], [2, 0]])
      totalMultiplier += SYMBOL_VALUES[newGrid[1][1]]
    }

    return { wins, totalMultiplier }
  }, [])

  const spin = useCallback(() => {
    if (spinning || coins < bet) return

    setCoins(prev => prev - bet)
    setSpinning(true)
    setLastWin(0)
    setWinningCells([])
    setMessage('Spinning...')

    // Animate through random symbols
    let spinCount = 0
    const spinInterval = setInterval(() => {
      setGrid([
        [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()],
        [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()],
        [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()]
      ])
      spinCount++

      if (spinCount >= 20) {
        clearInterval(spinInterval)

        // Generate final grid
        const finalGrid = [
          [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()],
          [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()],
          [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()]
        ]
        setGrid(finalGrid)

        // Check for wins
        const { wins, totalMultiplier } = checkWins(finalGrid)

        if (wins.length > 0) {
          const winAmount = bet * totalMultiplier
          setCoins(prev => prev + winAmount)
          setLastWin(winAmount)
          setWinningCells(wins.flat())
          setMessage(`You won ${winAmount} coins!`)
        } else {
          setMessage('Try again!')
        }

        setSpinning(false)
      }
    }, 80)
  }, [spinning, coins, bet, checkWins])

  const isWinningCell = (row, col) => {
    return winningCells.some(([r, c]) => r === row && c === col)
  }

  const addCoins = () => {
    setCoins(prev => prev + 100)
    setMessage('Added 100 coins!')
  }

  return (
    <div className="slot-machine">
      <h1 className="title">SLOT MACHINE</h1>

      <div className="stats">
        <div className="stat">
          <span className="stat-label">Coins</span>
          <span className="stat-value">{coins}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Last Win</span>
          <span className="stat-value win">{lastWin}</span>
        </div>
      </div>

      <div className="grid-container">
        <div className={`grid ${spinning ? 'spinning' : ''}`}>
          {grid.map((row, rowIndex) => (
            <div key={rowIndex} className="row">
              {row.map((symbol, colIndex) => (
                <div
                  key={colIndex}
                  className={`cell ${isWinningCell(rowIndex, colIndex) ? 'winning' : ''}`}
                >
                  <span className="symbol">{symbol}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="message">{message}</div>

      <div className="controls">
        <div className="bet-selector">
          <span className="bet-label">Bet:</span>
          <div className="bet-options">
            {BET_OPTIONS.map(option => (
              <button
                key={option}
                className={`bet-btn ${bet === option ? 'active' : ''}`}
                onClick={() => setBet(option)}
                disabled={spinning}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <button
          className="spin-btn"
          onClick={spin}
          disabled={spinning || coins < bet}
        >
          {spinning ? 'SPINNING...' : 'SPIN'}
        </button>

        <button className="add-coins-btn" onClick={addCoins} disabled={spinning}>
          + 100 Coins
        </button>
      </div>

      <div className="paytable">
        <h3>Paytable (multipliers)</h3>
        <div className="paytable-items">
          {SYMBOLS.map(symbol => (
            <div key={symbol} className="paytable-item">
              <span>{symbol}</span>
              <span>x{SYMBOL_VALUES[symbol]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SlotMachine
