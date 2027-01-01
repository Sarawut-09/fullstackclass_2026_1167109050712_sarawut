import { useRef, useState } from 'react'
import HistoryList from './components/HistoryList'

const VALID_OPERATORS = ['+', '-', '*', '/']
const NUMBER_INPUT_PATTERN = /^-?\d*\.?\d*$/

function formatNumber(value) {
  if (!Number.isFinite(value)) return 'Error'
  return Number(value.toFixed(10)).toString()
}

function PixelMascotLogo() {
  return (
    <div className="mc-mascot" aria-hidden="true">
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
        <rect x="1" y="1" width="14" height="14" fill="#2d1e12" />
        <rect x="2" y="2" width="12" height="4" fill="#63d14f" />
        <rect x="3" y="2" width="4" height="1" fill="#8df078" />
        <rect x="9" y="2" width="3" height="1" fill="#8df078" />
        <rect x="2" y="5" width="2" height="2" fill="#52b840" />
        <rect x="6" y="5" width="3" height="2" fill="#52b840" />
        <rect x="12" y="5" width="2" height="2" fill="#52b840" />
        <rect x="2" y="6" width="12" height="8" fill="#a7f3a0" />
        <rect x="2" y="6" width="2" height="1" fill="#52b840" />
        <rect x="6" y="6" width="3" height="1" fill="#52b840" />
        <rect x="12" y="6" width="2" height="1" fill="#52b840" />
        <rect x="2" y="13" width="12" height="1" fill="#77d66b" />
        <rect x="4" y="8" width="2" height="2" fill="#1b2e1b" />
        <rect x="10" y="8" width="2" height="2" fill="#1b2e1b" />
        <rect x="4" y="8" width="1" height="1" fill="#ffffff" />
        <rect x="10" y="8" width="1" height="1" fill="#ffffff" />
        <rect x="3" y="10" width="1" height="1" fill="#ff8fab" />
        <rect x="12" y="10" width="1" height="1" fill="#ff8fab" />
        <rect x="6" y="10" width="1" height="1" fill="#1b2e1b" />
        <rect x="9" y="10" width="1" height="1" fill="#1b2e1b" />
        <rect x="7" y="11" width="2" height="1" fill="#1b2e1b" />
      </svg>
    </div>
  )
}

function PixelHeart() {
  return (
    <svg className="mc-heart" viewBox="0 0 9 8" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="1" y="0" width="2" height="1" fill="#3b1118" />
      <rect x="6" y="0" width="2" height="1" fill="#3b1118" />
      <rect x="0" y="1" width="1" height="3" fill="#3b1118" />
      <rect x="3" y="1" width="3" height="1" fill="#3b1118" />
      <rect x="8" y="1" width="1" height="3" fill="#3b1118" />
      <rect x="1" y="4" width="1" height="1" fill="#3b1118" />
      <rect x="7" y="4" width="1" height="1" fill="#3b1118" />
      <rect x="2" y="5" width="1" height="1" fill="#3b1118" />
      <rect x="6" y="5" width="1" height="1" fill="#3b1118" />
      <rect x="3" y="6" width="1" height="1" fill="#3b1118" />
      <rect x="5" y="6" width="1" height="1" fill="#3b1118" />
      <rect x="4" y="7" width="1" height="1" fill="#3b1118" />
      <rect x="1" y="1" width="2" height="3" fill="#ff5c77" />
      <rect x="6" y="1" width="2" height="3" fill="#ff5c77" />
      <rect x="3" y="2" width="3" height="4" fill="#ff5c77" />
      <rect x="2" y="4" width="5" height="1" fill="#ff5c77" />
      <rect x="4" y="6" width="1" height="1" fill="#e11d48" />
      <rect x="2" y="1" width="1" height="1" fill="#ffd1dc" />
    </svg>
  )
}

function App() {
  const [firstValue, setFirstValue] = useState('')
  const [operator, setOperator] = useState('')
  const [secondValue, setSecondValue] = useState('')
  const [latestEntry, setLatestEntry] = useState(null)
  const [error, setError] = useState('')
  const [history, setHistory] = useState([])

  const secondInputRef = useRef(null)

  const handleCalculate = (e) => {
    e.preventDefault()

    const trimmedFirst = firstValue.trim()
    const trimmedOp = operator.trim()
    const trimmedSecond = secondValue.trim()

    if (trimmedFirst === '' || trimmedOp === '' || trimmedSecond === '') {
      setError('กรุณากรอกให้ครบทั้ง 3 ช่อง')
      return
    }

    const num1 = Number(trimmedFirst)
    const num2 = Number(trimmedSecond)

    if (Number.isNaN(num1) || Number.isNaN(num2)) {
      setError('กรุณาใส่เป็นตัวเลขเท่านั้น')
      return
    }

    if (!VALID_OPERATORS.includes(trimmedOp)) {
      setError('ใช้ได้เฉพาะ +  -  *  /')
      return
    }

    if (trimmedOp === '/' && num2 === 0) {
      setError('หารด้วย 0 ไม่ได้')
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

    const newEntry = {
      id: Date.now() + Math.random(),
      firstValue: formatNumber(num1),
      operator: trimmedOp,
      secondValue: formatNumber(num2),
      result: formatNumber(rawResult),
    }

    setHistory((prev) => [...prev, newEntry])
    setLatestEntry(newEntry)
    setError('')
  }

  const handleNumberBeforeInput = (e) => {
    if (e.data && !/^[0-9.-]+$/.test(e.data)) {
      e.preventDefault()
    }
  }

  const handleFirstValueChange = (e) => {
    const nextValue = e.target.value
    if (!NUMBER_INPUT_PATTERN.test(nextValue)) return
    setFirstValue(nextValue)
    setLatestEntry(null)
    if (error) setError('')
  }

  const handleSecondValueChange = (e) => {
    const nextValue = e.target.value
    if (!NUMBER_INPUT_PATTERN.test(nextValue)) return
    setSecondValue(nextValue)
    setLatestEntry(null)
    if (error) setError('')
  }

  const handleOperatorBeforeInput = (e) => {
    if (e.data && !/^[+\-*/]$/.test(e.data)) {
      e.preventDefault()
    }
  }

  const handleOperatorChange = (e) => {
    const nextValue = e.target.value
    if (nextValue !== '' && !VALID_OPERATORS.includes(nextValue)) return
    setOperator(nextValue)
    setLatestEntry(null)
    if (error) setError('')
  }

  const handlePickOperator = (op) => {
    setOperator(op)
    if (error) setError('')
    if (secondInputRef.current) {
      secondInputRef.current.focus()
    }
  }

  const handleResetInputs = () => {
    setFirstValue('')
    setOperator('')
    setSecondValue('')
    setLatestEntry(null)
    setError('')
  }

  const handleClearHistory = () => {
    setHistory([])
    setLatestEntry(null)
  }

  const handleRemoveItem = (id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id))
  }

  const handleSelectItem = (item) => {
    setFirstValue(item.firstValue)
    setOperator(item.operator)
    setSecondValue(item.secondValue)
    setLatestEntry(item)
    setError('')
  }

  // Visual step cue (no text needed): highlights whichever empty slot comes next
  const nextStep =
    firstValue.trim() === ''
      ? 'first'
      : operator.trim() === ''
        ? 'operator'
        : secondValue.trim() === ''
          ? 'second'
          : 'ready'

  const hasAnyInput = firstValue !== '' || operator !== '' || secondValue !== ''
  const livePreview = `${firstValue || '_'} ${operator || '?'} ${secondValue || '_'} =`

  return (
    <div className="mc-world">
      <div className="mc-cloud mc-cloud-1" aria-hidden="true" />
      <div className="mc-cloud mc-cloud-2" aria-hidden="true" />
      <div className="mc-cloud mc-cloud-3" aria-hidden="true" />

      <main className="mc-card">
        <div className="mc-grass-cap" aria-hidden="true">
          <div className="mc-grass-drip" />
        </div>

        <div className="mc-card-body">
          <header className="mc-header">
            <div className="mc-brand">
              <PixelMascotLogo />
              <h1 className="mc-title">Calculator</h1>
            </div>

            <div className="mc-hearts" aria-hidden="true">
              <PixelHeart />
              <PixelHeart />
              <PixelHeart />
            </div>
          </header>

          {/* Visual Equation Screen */}
          <section className="mc-screen" aria-label="ผลลัพธ์ล่าสุด" aria-live="polite">
            <div className="mc-screen-expression">
              {latestEntry
                ? `${latestEntry.firstValue} ${latestEntry.operator} ${latestEntry.secondValue} =`
                : hasAnyInput
                  ? livePreview
                  : '0 + 0 ='}
            </div>
            <div className="mc-screen-value">
              {latestEntry ? latestEntry.result : hasAnyInput ? '?' : '0'}
            </div>
          </section>

          {/* Self-Evident 3-Slot Visual Equation Form (Zero Text Labels) */}
          <form className="mc-form" onSubmit={handleCalculate} noValidate>
            <div className="mc-equation-row">
              {/* Slot 1: Number 1 */}
              <div className={`mc-slot-box mc-slot-num ${nextStep === 'first' ? 'is-next' : ''}`}>
                <input
                  id="first-value"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  className="mc-input"
                  placeholder="0"
                  aria-label="ตัวเลขที่ 1"
                  value={firstValue}
                  onBeforeInput={handleNumberBeforeInput}
                  onChange={handleFirstValueChange}
                />
              </div>

              {/* Slot 2: Distinct Square Operator Slot with 2x2 visual watermark */}
              <div className={`mc-slot-box mc-slot-op ${nextStep === 'operator' ? 'is-next' : ''}`}>
                {operator === '' && (
                  <div className="mc-op-watermark" aria-hidden="true">
                    <span>+</span>
                    <span>-</span>
                    <span>*</span>
                    <span>/</span>
                  </div>
                )}
                <input
                  id="operator"
                  type="text"
                  autoComplete="off"
                  className="mc-input mc-input-op"
                  aria-label="เครื่องหมาย (+, -, *, /)"
                  maxLength={1}
                  value={operator}
                  onBeforeInput={handleOperatorBeforeInput}
                  onChange={handleOperatorChange}
                />
              </div>

              {/* Slot 3: Number 2 */}
              <div className={`mc-slot-box mc-slot-num ${nextStep === 'second' ? 'is-next' : ''}`}>
                <input
                  ref={secondInputRef}
                  id="second-value"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  className="mc-input"
                  placeholder="0"
                  aria-label="ตัวเลขที่ 2"
                  value={secondValue}
                  onBeforeInput={handleNumberBeforeInput}
                  onChange={handleSecondValueChange}
                />
              </div>
            </div>

            {/* Interactive Operator Chips centered beneath the middle slot */}
            <div className="mc-op-quickbar" aria-label="เลือกเครื่องหมายด่วน">
              {VALID_OPERATORS.map((op) => (
                <button
                  key={op}
                  type="button"
                  className={`mc-op-chip ${operator === op ? 'is-active' : ''}`}
                  onClick={() => handlePickOperator(op)}
                  aria-label={`เลือกเครื่องหมาย ${op}`}
                >
                  {op}
                </button>
              ))}
            </div>

            {error && (
              <div className="mc-error" role="alert">
                {error}
              </div>
            )}

            <div className="mc-actions">
              <button
                type="submit"
                className={`mc-btn mc-btn-primary ${nextStep === 'ready' ? 'is-ready' : ''}`}
                aria-label="คำนวณ"
                title="คำนวณ"
              >
                <span className="mc-btn-eq">=</span>
              </button>
              <button
                type="button"
                className="mc-btn mc-btn-secondary"
                onClick={handleResetInputs}
                aria-label="ล้างค่า"
                title="ล้างค่า"
              >
                AC
              </button>
            </div>
          </form>

          {/* Child Component: HistoryList */}
          <HistoryList
            items={history}
            onClear={handleClearHistory}
            onRemoveItem={handleRemoveItem}
            onSelectItem={handleSelectItem}
          />
        </div>
      </main>
    </div>
  )
}

export default App
