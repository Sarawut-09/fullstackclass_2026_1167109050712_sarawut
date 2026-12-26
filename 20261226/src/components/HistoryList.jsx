function HistoryList({ items, onClear, onRemoveItem, onSelectItem }) {
  return (
    <aside className="history-panel" aria-label="ประวัติการคำนวณ">
      <div className="history-header">
        <div className="history-title-wrap">
          <svg
            className="history-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <polyline points="12 7 12 12 15.5 14" />
          </svg>
          <h2 className="history-title">
            History <span className="history-count">({items.length})</span>
          </h2>
        </div>

        {items.length > 0 && (
          <button type="button" className="clear-btn" onClick={onClear}>
            ล้างประวัติ
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="history-empty">
          <p>ยังไม่มีรายการคำนวณ</p>
          <span>ผลลัพธ์จะแสดงที่นี่ เช่น 1 + 1 = 2</span>
        </div>
      ) : (
        <ul className="history-list">
          {items.map((item, index) => (
            <li key={item.id} className="history-item">
              <button
                type="button"
                className="history-item-content"
                onClick={() => onSelectItem && onSelectItem(item)}
                title="คลิกเพื่อนำค่ากลับมาคำนวณ"
              >
                <span className="history-index">#{index + 1}</span>
                <span className="history-expression">
                  {item.firstValue} {item.operator} {item.secondValue} ={' '}
                  <strong className="history-result">{item.result}</strong>
                </span>
              </button>
              <button
                type="button"
                className="delete-item-btn"
                onClick={() => onRemoveItem(item.id)}
                aria-label={`ลบรายการ ${item.firstValue} ${item.operator} ${item.secondValue} = ${item.result}`}
                title="ลบรายการนี้"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

export default HistoryList
