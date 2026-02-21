import { useEffect, useMemo, useState } from 'react'
import { ASSET_DESCRIPTIONS } from './constants/assetDescriptions.js'

const SEGMENT_COUNT = 60
const SEGMENT_VALUE = 1000

const ASSET_COLORS = {
  Tech: '#3b82f6',
  Consumer: '#ef4444',
  Gold: '#f59e0b',
  Energy: '#10b981',
  Speculative: '#8b5cf6',
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function AllocationBars({ assetsByName, totalBudget, onAssetValueChange }) {
  const assetNames = useMemo(() => Object.keys(assetsByName), [assetsByName])
  const [draggingAssetName, setDraggingAssetName] = useState(null)
  const [hoveredAssetName, setHoveredAssetName] = useState(null)

  useEffect(() => {
    const stopDragging = () => setDraggingAssetName(null)
    window.addEventListener('mouseup', stopDragging)
    window.addEventListener('touchend', stopDragging)
    window.addEventListener('touchcancel', stopDragging)
    return () => {
      window.removeEventListener('mouseup', stopDragging)
      window.removeEventListener('touchend', stopDragging)
      window.removeEventListener('touchcancel', stopDragging)
    }
  }, [])

  const getMaxForAsset = (assetName) => {
    const othersSum = assetNames
      .filter((name) => name !== assetName)
      .reduce((sum, name) => sum + (assetsByName[name]?.value ?? 0), 0)
    const budgetCap = Math.max(0, totalBudget - othersSum)
    return Math.min(budgetCap, SEGMENT_COUNT * SEGMENT_VALUE)
  }

  const updateAssetFromSegments = (assetName, segmentCount) => {
    const maxForAsset = getMaxForAsset(assetName)
    const requestedValue = segmentCount * SEGMENT_VALUE
    const nextValue = clamp(requestedValue, 0, maxForAsset)
    onAssetValueChange(assetName, nextValue)
  }

  const getSegmentsFromClientY = (clientY, currentTarget) => {
    const rect = currentTarget.getBoundingClientRect()
    const fromBottom = rect.bottom - clientY
    const segmentHeight = rect.height / SEGMENT_COUNT
    return clamp(Math.ceil(fromBottom / segmentHeight), 0, SEGMENT_COUNT)
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 20 }}>
      {assetNames.map((assetName) => {
        const assetValue = assetsByName[assetName]?.value ?? 0
        const assetColor = ASSET_COLORS[assetName] ?? '#60a5fa'

        return (
          <div
            key={assetName}
            style={{
              minWidth: 120,
              padding: 14,
              border: '1px solid #444',
              borderRadius: 8,
              textAlign: 'center',
              userSelect: 'none',
            }}
          >
            <div style={{ position: 'relative', marginBottom: 6 }}>
              <h3
                style={{ margin: 0, cursor: 'help' }}
                onMouseEnter={() => setHoveredAssetName(assetName)}
                onMouseLeave={() => setHoveredAssetName(null)}
              >
                {assetName}
              </h3>
              {hoveredAssetName === assetName && ASSET_DESCRIPTIONS[assetName] && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 260,
                    background: '#1e1e1e',
                    color: '#f1f1f1',
                    border: '1px solid #3f3f3f',
                    borderRadius: 8,
                    padding: '8px 10px',
                    fontSize: 12,
                    lineHeight: 1.4,
                    zIndex: 20,
                    textAlign: 'left',
                  }}
                >
                  {ASSET_DESCRIPTIONS[assetName]}
                </div>
              )}
            </div>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>${assetValue.toLocaleString()}</div>
            <div
              onMouseDown={(e) => {
                setDraggingAssetName(assetName)
                const nextSegments = getSegmentsFromClientY(e.clientY, e.currentTarget)
                updateAssetFromSegments(assetName, nextSegments)
              }}
              onMouseMove={(e) => {
                if (draggingAssetName !== assetName || e.buttons !== 1) return
                const nextSegments = getSegmentsFromClientY(e.clientY, e.currentTarget)
                updateAssetFromSegments(assetName, nextSegments)
              }}
              onTouchStart={(e) => {
                setDraggingAssetName(assetName)
                const touch = e.touches[0]
                if (!touch) return
                const nextSegments = getSegmentsFromClientY(touch.clientY, e.currentTarget)
                updateAssetFromSegments(assetName, nextSegments)
              }}
              onTouchMove={(e) => {
                if (draggingAssetName !== assetName) return
                const touch = e.touches[0]
                if (!touch) return
                e.preventDefault()
                const nextSegments = getSegmentsFromClientY(touch.clientY, e.currentTarget)
                updateAssetFromSegments(assetName, nextSegments)
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                gap: 2,
                width: 56,
                height: 360,
                margin: '0 auto',
                padding: 6,
                borderRadius: 6,
                border: '1px solid #333',
                background: '#101010',
                touchAction: 'none',
                cursor: 'ns-resize',
              }}
            >
              {Array.from({ length: SEGMENT_COUNT }, (_, index) => {
                const segmentNumberFromBottom = SEGMENT_COUNT - index
                const isFilled = assetValue >= segmentNumberFromBottom * SEGMENT_VALUE

                return (
                  <div
                    key={segmentNumberFromBottom}
                    onClick={() => updateAssetFromSegments(assetName, segmentNumberFromBottom)}
                    style={{
                      width: '100%',
                      height: 4,
                      borderRadius: 2,
                      background: isFilled ? assetColor : '#2a2a2a',
                      transition: 'background-color 120ms linear',
                    }}
                  />
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default AllocationBars
