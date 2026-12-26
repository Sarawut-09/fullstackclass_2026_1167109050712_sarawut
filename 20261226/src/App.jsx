import { useEffect, useState } from 'react'
import HistoryList from './components/HistoryList'

const VALID_OPERATORS = ['+', '-', '*', '/']

function formatNumber(value) {
  if (!Number.isFinite(value)) return 'Error'
  return Number(value.toFixed(10)).toString()
}

function displayOperatorSymbol(op) {
  if (op === '*') return '×'
  if (op === '/') return '÷'
  if (op === '-') return '−'
  return op
}

function App() {
  const [firstValue, setFirstValue] = useState('')
  const [operator, setOperator] = useState('')
  const [secondValue, setSecondValue] = useState('')
  const [activeField, setActiveField] = useState('first')
  const [justCalculated, setJustCalculated] = useState(false)
  const [displayResult, setDisplayResult] = useState('0')
  const [error, setError] = useState('')
  const [history, setHistory] = useState([])
  const [showHistory, setShowHistory] = useState(true)

  const handleCalculate = (e) => {
    if (e) e.preventDefault()

    const trimmedFirst = firstValue.trim()
    const trimmedOp = operator.trim()
    const trimmedSecond = secondValue.trim()

    if (trimmedFirst === '' || trimmedOp === '' || trimmedSecond === '') {
      return
    }

    const num1 = Number(trimmedFirst)
    const num2 = Number(trimmedSecond)

    if (Number.isNaN(num1) || Number.isNaN(num2)) {
      setError('ตัวเลขไม่ถูกต้อง')
      return
    }

    if (!VALID_OPERATORS.includes(trimmedOp)) {
      setError('Operator ไม่ถูกต้อง')
      return
    }

    if (trimmedOp === '/' && num2 === 0) {
      setError('ไม่สามารถหารด้วย 0 ได้')
      setDisplayResult('Error')
      return
    }

    let rawResult
    switch (trimmedOp) {
      case '+':
        rawResult = num1 + num2
        break
      case '-':
        rawResult = num1 - num2
        break
      case '*':
        rawResult = num1 * num2
        break
      case '/':
        rawResult = num1 / num2
        break
      default:
        return
    }

    const formattedResult = formatNumber(rawResult)
    const newEntry = {
      id: Date.now() + Math.random(),
      firstValue: formatNumber(num1),
      operator: trimmedOp,
      secondValue: formatNumber(num2),
      result: formattedResult,
    }

    setHistory((prev) => [...prev, newEntry])
    setDisplayResult(formattedResult)
    setError('')
    setJustCalculated(true)
  }

  const handleDigitClick = (digit) => {
    setError('')

    if (justCalculated) {
      const next = digit === '.' ? '0.' : digit
      setFirstValue(next)
      setOperator('')
      setSecondValue('')
      setActiveField('first')
      setDisplayResult(next)
      setJustCalculated(false)
      return
    }

    if (activeField === 'first') {
      if (digit === '.' && firstValue.includes('.')) return
      const next = digit === '.' && firstValue === '' ? '0.' : firstValue + digit
      setFirstValue(next)
      setDisplayResult(next)
    } else {
      if (digit === '.' && secondValue.includes('.')) return
      const next = digit === '.' && secondValue === '' ? '0.' : secondValue + digit
      setSecondValue(next)
      setDisplayResult(next)
    }
  }

  const handleOperatorClick = (op) => {
    setError('')
    if (justCalculated && displayResult !== 'Error') {
      setFirstValue(displayResult)
      setSecondValue('')
      setOperator(op)
      setActiveField('second')
      setJustCalculated(false)
      return
    }

    if (firstValue === '') {
      setFirstValue(displayResult !== 'Error' ? displayResult : '0')
    }
    setOperator(op)
    setActiveField('second')
  }

  const handleClearAll = () => {
    setFirstValue('')
    setOperator('')
    setSecondValue('')
    setDisplayResult('0')
    setError('')
    setActiveField('first')
    setJustCalculated(false)
  }

  const handleBackspace = () => {
    setError('')
    if (justCalculated) {
      handleClearAll()
      return
    }

    if (activeField === 'second' && secondValue !== '') {
      const next = secondValue.slice(0, -1)
      setSecondValue(next)
      setDisplayResult(next || firstValue || '0')
    } else if (operator !== '' && secondValue === '') {
      setOperator('')
      setActiveField('first')
      setDisplayResult(firstValue || '0')
    } else if (firstValue !== '') {
      const next = firstValue.slice(0, -1)
      setFirstValue(next)
      setDisplayResult(next || '0')
    }
  }

  const handleToggleSign = () => {
    setError('')
    if (justCalculated && displayResult !== '0' && displayResult !== 'Error') {
      const next = displayResult.startsWith('-') ? displayResult.slice(1) : `-${displayResult}`
      setFirstValue(next)
      setOperator('')
      setSecondValue('')
      setActiveField('first')
      setDisplayResult(next)
      setJustCalculated(false)
      return
    }

    if (activeField === 'second' && secondValue !== '') {
      const next = secondValue.startsWith('-') ? secondValue.slice(1) : `-${secondValue}`
      setSecondValue(next)
      setDisplayResult(next)
    } else if (firstValue !== '') {
      const next = firstValue.startsWith('-') ? firstValue.slice(1) : `-${firstValue}`
      setFirstValue(next)
      setDisplayResult(next)
    }
  }

  const handlePercent = () => {
    setError('')
    if (justCalculated && displayResult !== 'Error') {
      const next = formatNumber(Number(displayResult) / 100)
      setFirstValue(next)
      setOperator('')
      setSecondValue('')
      setActiveField('first')
      setDisplayResult(next)
      setJustCalculated(false)
      return
    }

    if (activeField === 'second' && secondValue !== '' && !Number.isNaN(Number(secondValue))) {
      const next = formatNumber(Number(secondValue) / 100)
      setSecondValue(next)
      setDisplayResult(next)
    } else if (firstValue !== '' && !Number.isNaN(Number(firstValue))) {
      const next = formatNumber(Number(firstValue) / 100)
      setFirstValue(next)
      setDisplayResult(next)
    }
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') {
        handleDigitClick(e.key)
      } else if (e.key === '.') {
        handleDigitClick('.')
      } else if (VALID_OPERATORS.includes(e.key)) {
        handleOperatorClick(e.key)
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault()
        handleCalculate()
      } else if (e.key === 'Backspace') {
        handleBackspace()
      } else if (e.key === 'Escape') {
        handleClearAll()
      } else if (e.key === '%') {
        handlePercent()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const handleClearHistory = () => {
    setHistory([])
  }

  const handleRemoveItem = (id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id))
  }

  const handleSelectItem = (item) => {
    setFirstValue(item.firstValue)
    setOperator(item.operator)
    setSecondValue(item.secondValue)
    setDisplayResult(item.result)
    setError('')
    setActiveField('second')
    setJustCalculated(true)
  }

  const liveExpression = [
    firstValue,
    operator ? displayOperatorSymbol(operator) : '',
    secondValue,
  ]
    .filter(Boolean)
    .join('')

  const mainDisplayText = justCalculated ? displayResult : liveExpression || '0'
  const topExpressionText = justCalculated ? liveExpression : ''
  const isTyping = !justCalculated && liveExpression !== ''

  const displaySizeClass =
    mainDisplayText.length > 13
      ? 'calc-main-display is-xs'
      : mainDisplayText.length > 9
        ? 'calc-main-display is-sm'
        : 'calc-main-display'

  return (
    <div className="page-layout">
      <main className="calculator-shell">
        <header className="calc-topbar">
          <button
            type="button"
            className={`icon-circle-btn ${showHistory ? 'active' : ''}`}
            onClick={() => setShowHistory((prev) => !prev)}
            aria-label="แสดงหรือซ่อนประวัติ"
            title="ประวัติการคำนวณ"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15.5 14" />
            </svg>
          </button>

          <h1 className="calc-title">Calculator</h1>

          <button
            type="button"
            className="logo-badge"
            onClick={handleClearAll}
            aria-label="Calculator Logo - รีเซ็ตเครื่องคิดเลข"
            title="Calculator (คลิกเพื่อรีเซ็ต)"
          >
            <svg
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="calcLogoBorder" x1="3" y1="3" x2="37" y2="37" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#4ade80" />
                  <stop offset="55%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>
                <linearGradient id="calcLogoFill" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0d2b1d" />
                  <stop offset="100%" stopColor="#05130b" />
                </linearGradient>
                <linearGradient id="calcLogoAccent" x1="21" y1="21" x2="35" y2="35" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#4ade80" />
                  <stop offset="100%" stopColor="#16a34a" />
                </linearGradient>
              </defs>

              {/* Sleek squircle frame */}
              <rect
                x="2.5"
                y="2.5"
                width="35"
                height="35"
                rx="11"
                fill="url(#calcLogoFill)"
                stroke="url(#calcLogoBorder)"
                strokeWidth="2"
              />

              {/* Subtle 4-quadrant crosshair */}
              <line x1="20" y1="6.5" x2="20" y2="33.5" stroke="#1f4d35" strokeWidth="1" />
              <line x1="6.5" y1="20" x2="33.5" y2="20" stroke="#1f4d35" strokeWidth="1" />

              {/* Highlighted bottom-right quadrant */}
              <rect x="21.2" y="21.2" width="13.8" height="13.8" rx="6.5" fill="url(#calcLogoAccent)" />

              {/* Top-left: + */}
              <path
                d="M12.2 9.2V15.2M9.2 12.2H15.2"
                stroke="#ecfdf5"
                strokeWidth="2.1"
                strokeLinecap="round"
              />

              {/* Top-right: − */}
              <path
                d="M24.8 12.2H30.8"
                stroke="#86efac"
                strokeWidth="2.1"
                strokeLinecap="round"
              />

              {/* Bottom-left: × */}
              <path
                d="M9.8 25.4L14.6 30.2M14.6 25.4L9.8 30.2"
                stroke="#86efac"
                strokeWidth="2.1"
                strokeLinecap="round"
              />

              {/* Bottom-right: ÷ */}
              <path
                d="M25.1 28.1H31.1"
                stroke="#052e16"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <circle cx="28.1" cy="24.9" r="1.15" fill="#052e16" />
              <circle cx="28.1" cy="31.3" r="1.15" fill="#052e16" />
            </svg>
          </button>
        </header>

        <form onSubmit={handleCalculate} noValidate>
          <section className="display-area" aria-label="หน้าจอแสดงผล">
            {error ? (
              <div className="calc-error" role="alert">
                {error}
              </div>
            ) : (
              <div className="calc-expression-preview">{topExpressionText || '\u00A0'}</div>
            )}

            <div className={displaySizeClass} aria-live="polite">
              {mainDisplayText}
            </div>
          </section>

          <section className="keypad-grid" aria-label="แป้นกดเครื่องคิดเลข">
            <button
              type="button"
              className="key-btn key-fn"
              onClick={handleBackspace}
              aria-label="ลบตัวอักษร"
            >
              <svg
                className="key-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
                <line x1="18" y1="9" x2="12" y2="15" />
                <line x1="12" y1="9" x2="18" y2="15" />
              </svg>
            </button>
            <button type="button" className="key-btn key-fn" onClick={handleClearAll}>
              {isTyping ? 'C' : 'AC'}
            </button>
            <button type="button" className="key-btn key-fn" onClick={handlePercent}>
              %
            </button>
            <button
              type="button"
              className={`key-btn key-op ${operator === '/' && !justCalculated ? 'selected' : ''}`}
              onClick={() => handleOperatorClick('/')}
              aria-label="หาร"
            >
              ÷
            </button>

            <button type="button" className="key-btn key-num" onClick={() => handleDigitClick('7')}>
              7
            </button>
            <button type="button" className="key-btn key-num" onClick={() => handleDigitClick('8')}>
              8
            </button>
            <button type="button" className="key-btn key-num" onClick={() => handleDigitClick('9')}>
              9
            </button>
            <button
              type="button"
              className={`key-btn key-op ${operator === '*' && !justCalculated ? 'selected' : ''}`}
              onClick={() => handleOperatorClick('*')}
              aria-label="คูณ"
            >
              ×
            </button>

            <button type="button" className="key-btn key-num" onClick={() => handleDigitClick('4')}>
              4
            </button>
            <button type="button" className="key-btn key-num" onClick={() => handleDigitClick('5')}>
              5
            </button>
            <button type="button" className="key-btn key-num" onClick={() => handleDigitClick('6')}>
              6
            </button>
            <button
              type="button"
              className={`key-btn key-op ${operator === '-' && !justCalculated ? 'selected' : ''}`}
              onClick={() => handleOperatorClick('-')}
              aria-label="ลบ"
            >
              −
            </button>

            <button type="button" className="key-btn key-num" onClick={() => handleDigitClick('1')}>
              1
            </button>
            <button type="button" className="key-btn key-num" onClick={() => handleDigitClick('2')}>
              2
            </button>
            <button type="button" className="key-btn key-num" onClick={() => handleDigitClick('3')}>
              3
            </button>
            <button
              type="button"
              className={`key-btn key-op ${operator === '+' && !justCalculated ? 'selected' : ''}`}
              onClick={() => handleOperatorClick('+')}
              aria-label="บวก"
            >
              +
            </button>

            <button
              type="button"
              className="key-btn key-num key-sign"
              onClick={handleToggleSign}
              aria-label="สลับเครื่องหมายบวกลบ"
            >
              +/−
            </button>
            <button type="button" className="key-btn key-num" onClick={() => handleDigitClick('0')}>
              0
            </button>
            <button type="button" className="key-btn key-num" onClick={() => handleDigitClick('.')}>
              .
            </button>
            <button
              type="submit"
              className="key-btn key-op key-equals"
              aria-label="คำนวณ"
              title="คำนวณ"
            >
              =
            </button>
          </section>
        </form>
      </main>

      {showHistory && (
        <HistoryList
          items={history}
          onClear={handleClearHistory}
          onRemoveItem={handleRemoveItem}
          onSelectItem={handleSelectItem}
        />
      )}
    </div>
  )
}

export default App
