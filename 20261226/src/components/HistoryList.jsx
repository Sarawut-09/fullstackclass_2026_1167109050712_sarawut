function PixelEmerald() {
  return (
    <svg className="mc-emerald-icon" viewBox="0 0 10 12" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="3" y="0" width="4" height="1" fill="#14532d" />
      <rect x="2" y="1" width="1" height="1" fill="#14532d" />
      <rect x="7" y="1" width="1" height="1" fill="#14532d" />
      <rect x="1" y="2" width="1" height="8" fill="#14532d" />
      <rect x="8" y="2" width="1" height="8" fill="#14532d" />
      <rect x="2" y="10" width="1" height="1" fill="#14532d" />
      <rect x="7" y="10" width="1" height="1" fill="#14532d" />
      <rect x="3" y="11" width="4" height="1" fill="#14532d" />
      <rect x="3" y="1" width="4" height="10" fill="#22c55e" />
      <rect x="2" y="2" width="6" height="8" fill="#22c55e" />
      <rect x="3" y="2" width="2" height="4" fill="#86efac" />
      <rect x="3" y="2" width="1" height="2" fill="#ecfdf5" />
      <rect x="6" y="6" width="1" height="3" fill="#15803d" />
    </svg>
  )
}

function HistoryList({ items, onClear, onRemoveItem, onSelectItem }) {
  return (
    <section className="mc-history" aria-label="ประวัติผลลัพธ์การคำนวณ">
      <div className="mc-history-header">
        <div className="mc-history-title-wrap">
          <PixelEmerald />
          <h2 className="mc-history-title">
            History <span className="mc-history-count">({items.length})</span>
          </h2>
        </div>

        {items.length > 0 && (
          <button type="button" className="mc-clear-btn" onClick={onClear}>
            Clear
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mc-history-empty" aria-label="ยังไม่มีรายการประวัติ">
          <span className="mc-empty-example">1 + 1 = 2</span>
          <span className="mc-empty-example">2 + 3 = 5</span>
        </div>
      ) : (
        <ul className="mc-history-list">
          {items.map((item, index) => (
            <li key={item.id} className="mc-history-item">
              <button
                type="button"
                className="mc-history-item-btn"
                onClick={() => onSelectItem && onSelectItem(item)}
                title="คลิกเพื่อดึงค่ากลับมาคำนวณ"
              >
                <span className="mc-history-index">#{index + 1}</span>
                <span className="mc-history-expression">
                  {item.firstValue} {item.operator} {item.secondValue} ={' '}
                  <strong className="mc-history-result">{item.result}</strong>
                </span>
              </button>
              <button
                type="button"
                className="mc-delete-btn"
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
    </section>
  )
}

export default HistoryList
