import React from 'react'
import { useState, useEffect, useRef } from 'react'
import Events from './Events.jsx'
import Allocate from './allocate.jsx'
import { ASSET_DESCRIPTIONS } from './constants/assetDescriptions.js'

const GOAL_AMOUNT = 70000
const FAIL_LOSS_PERCENT = 0.25
const ANIMATION_DURATION_MS = 1100
const YEAR_TICK_MS = 320
const ASSET_NAMES = ['Tech', 'Consumer', 'Gold', 'Energy', 'Speculative']
const EVENT_IMAGES_IN_ORDER = [
  new URL('../Images/1.jpg', import.meta.url).href,
  new URL('../Images/2.avif', import.meta.url).href,
  new URL('../Images/3.jpg', import.meta.url).href,
  new URL('../Images/4.webp', import.meta.url).href,
  new URL('../Images/5.webp', import.meta.url).href,
  new URL('../Images/6.webp', import.meta.url).href,
  new URL('../Images/7.jpg', import.meta.url).href,
  new URL('../Images/8.jpg', import.meta.url).href,
  new URL('../Images/9.png', import.meta.url).href,
  new URL('../Images/10.jpg', import.meta.url).href,
]

function AnimatedValue({ start, end, duration, onComplete }) {
  const [displayValue, setDisplayValue] = useState(start)
  const startTimeRef = useRef(null)

  useEffect(() => {
    startTimeRef.current = performance.now()
    setDisplayValue(start)
  }, [start, end])

  useEffect(() => {
    const animate = (timestamp) => {
      if (startTimeRef.current === null) startTimeRef.current = timestamp
      const elapsed = timestamp - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 2)
      const current = Math.round(start + (end - start) * eased)
      setDisplayValue(current)
      if (progress < 1) {
        requestAnimationFrame(animate)
      } else if (typeof onComplete === 'function') {
        onComplete()
      }
    }
    const id = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(id)
  }, [start, end, duration, onComplete])

  return <span>{displayValue.toLocaleString()}</span>
}

function Game({
  totalVal,
  initialVal,
  Techval,
  ConsumerVal,
  Goldval,
  Energyval,
  Speculativeval,
  assetStateMap,
  setInitialVal,
  onGameComplete,
}) {
  const eventData = Events()
  const chronologicalChains = eventData.chronologicalEventChains

  const [chronologicalIndex, setChronologicalIndex] = useState(0)
  const [isGameEnd, setIsGameEnd] = useState(false)
  const [isFired, setIsFired] = useState(false)
  const [isAllocating, setIsAllocating] = useState(false)
  const [eventAnimating, setEventAnimating] = useState(null)
  const [awaitingAllocateClick, setAwaitingAllocateClick] = useState(false)
  const [displayedEventResult, setDisplayedEventResult] = useState(null)
  const [yearTransition, setYearTransition] = useState(null)
  const [hoveredAssetName, setHoveredAssetName] = useState(null)
  const [currentChain, setCurrentChain] = useState(() => chronologicalChains[0])
  const [currentEventIndex, setCurrentEventIndex] = useState(0)
  const hasStartedFirstEventRef = useRef(false)
  const hasReportedEndRef = useRef(false)
  const [isSubmittingFiredResult, setIsSubmittingFiredResult] = useState(false)

  const getEventFromChain = (chain) => {
    if (!chain?.events?.[0]) return null
    return {
      ...chain.events[0],
      chainName: chain.name,
      eventIndex: 0,
      totalEvents: chain.events.length,
    }
  }

  const [Currentevent, setCurrentevent] = useState(() => getEventFromChain(chronologicalChains[0]))
  const effectiveCurrentEvent = Currentevent ?? getEventFromChain(chronologicalChains[chronologicalIndex])

  const getEventAtChronologicalIndex = (index) => {
    if (index < 0 || index >= chronologicalChains.length) return null
    const chain = chronologicalChains[index]
    setCurrentChain(chain)
    setCurrentEventIndex(0)
    return getEventFromChain(chain)
  }

  const isLastEventInChain = () => {
    if (!currentChain || !Currentevent) return false
    return Currentevent.eventIndex === currentChain.events.length - 1
  }

  const getDateYears = (dateText) => {
    const yearMatches = String(dateText ?? '').match(/\d{4}/g)
    if (!yearMatches || yearMatches.length === 0) return null
    const years = yearMatches.map(Number).filter(Number.isFinite)
    if (years.length === 0) return null
    return { start: years[0], end: years[years.length - 1] }
  }

  const getCurrentAssetValues = () => ({
    Tech: assetStateMap?.Tech?.value ?? Techval ?? 0,
    Consumer: assetStateMap?.Consumer?.value ?? ConsumerVal ?? 0,
    Gold: assetStateMap?.Gold?.value ?? Goldval ?? 0,
    Energy: assetStateMap?.Energy?.value ?? Energyval ?? 0,
    Speculative: assetStateMap?.Speculative?.value ?? Speculativeval ?? 0,
  })

  const getCashFromAssetValues = (assetValues) => {
    const allocated = Object.values(assetValues).reduce((sum, value) => sum + (value ?? 0), 0)
    return Math.max(0, (totalVal ?? 0) - allocated)
  }

  const queueEventAnimation = (eventData, beforeValues, cash) => {
    if (!eventData?.sectors) return

    const afterValues = {}
    const changes = {}

    eventData.sectors.forEach(({ name, percentage }) => {
      const before = beforeValues[name] ?? 0
      const after = Math.max(0, Math.floor(before * percentage))
      afterValues[name] = after
      const amount = after - before
      const percent = before > 0 ? Math.round((amount / before) * 100) : 0
      changes[name] = { amount, percent }
    })

    ASSET_NAMES.forEach((name) => {
      if (!(name in afterValues)) {
        afterValues[name] = beforeValues[name] ?? 0
        changes[name] = { amount: 0, percent: 0 }
      }
    })

    const totalBefore = cash + Object.values(beforeValues).reduce((sum, v) => sum + (v ?? 0), 0)
    const newTotal = cash + Object.values(afterValues).reduce((sum, v) => sum + (v ?? 0), 0)

    setEventAnimating({
      eventData,
      beforeValues,
      afterValues,
      changes,
      totalBefore,
      newTotal,
    })
  }

  const applyEventAndContinue = () => {
    if (!eventAnimating) return
    const { totalBefore, newTotal, changes } = eventAnimating
    const totalChange = newTotal - totalBefore
    const totalPercent = totalBefore > 0 ? Math.round((totalChange / totalBefore) * 100) : 0
    const eventToApply = eventAnimating.eventData ?? effectiveCurrentEvent

    if (!eventToApply?.sectors) {
      setEventAnimating(null)
      return
    }

    eventToApply.sectors.forEach(({ name, percentage }) => {
      const asset = assetStateMap?.[name]
      if (asset?.setter) {
        asset.setter((prev) => Math.max(0, Math.floor(prev * percentage)))
      }
    })

    setDisplayedEventResult({ changes, totalChange, totalPercent })
    setEventAnimating(null)
    setAwaitingAllocateClick(true)

    if (totalBefore > 0 && (totalBefore - newTotal) / totalBefore > FAIL_LOSS_PERCENT) {
      setIsFired(true)
      setAwaitingAllocateClick(false)
      setDisplayedEventResult(null)
      return
    }
  }

  useEffect(() => {
    if (!eventAnimating) return
    const t = setTimeout(applyEventAndContinue, ANIMATION_DURATION_MS)
    return () => clearTimeout(t)
  }, [eventAnimating])

  useEffect(() => {
    if (hasStartedFirstEventRef.current) return
    if (chronologicalIndex !== 0) return
    if (isAllocating) return
    const firstEvent = effectiveCurrentEvent
    if (!firstEvent?.sectors) return

    hasStartedFirstEventRef.current = true
    if (!Currentevent) setCurrentevent(firstEvent)
    const beforeValues = getCurrentAssetValues()
    const cash = getCashFromAssetValues(beforeValues)
    queueEventAnimation(firstEvent, beforeValues, cash)
  }, [chronologicalIndex, isAllocating, effectiveCurrentEvent, Currentevent, totalVal, chronologicalChains])

  useEffect(() => {
    if (!yearTransition) return
    if (yearTransition.current >= yearTransition.to) return

    const tick = setTimeout(() => {
      setYearTransition((prev) => {
        if (!prev) return prev
        return { ...prev, current: Math.min(prev.current + 1, prev.to) }
      })
    }, YEAR_TICK_MS)

    return () => clearTimeout(tick)
  }, [yearTransition])

  useEffect(() => {
    if (!yearTransition) return
    const watchdog = setTimeout(() => {
      setYearTransition((prev) => {
        if (!prev) return prev
        if (prev.current >= prev.to) return prev
        return { ...prev, current: prev.to }
      })
    }, 3000)

    return () => clearTimeout(watchdog)
  }, [yearTransition])

  useEffect(() => {
    if (!yearTransition) return
    if (yearTransition.current < yearTransition.to) return

    const { nextEvent, beforeValues, cash } = yearTransition
    setYearTransition(null)
    queueEventAnimation(nextEvent, beforeValues, cash)
  }, [yearTransition])

  const assetEntries = assetStateMap
    ? Object.entries(assetStateMap)
    : [
        ['Tech', { value: Techval }],
        ['Consumer', { value: ConsumerVal }],
        ['Gold', { value: Goldval }],
        ['Energy', { value: Energyval }],
        ['Speculative', { value: Speculativeval }],
      ]

  const handleregen = () => {
    if (!effectiveCurrentEvent?.sectors) return
    const beforeValues = getCurrentAssetValues()
    const cash = getCashFromAssetValues(beforeValues)
    queueEventAnimation(effectiveCurrentEvent, beforeValues, cash)
  }

  const handleAllocationContinue = (allocatedValues) => {
    setIsAllocating(false)
    setAwaitingAllocateClick(false)
    setDisplayedEventResult(null)

    const nextEv = getEventAtChronologicalIndex(chronologicalIndex) ?? getEventFromChain(chronologicalChains[chronologicalIndex])
    if (!nextEv) {
      setIsGameEnd(true)
      return
    }
    setCurrentevent(nextEv)

    const beforeValues = allocatedValues
      ? {
          Tech: allocatedValues.Tech ?? 0,
          Consumer: allocatedValues.Consumer ?? 0,
          Gold: allocatedValues.Gold ?? 0,
          Energy: allocatedValues.Energy ?? 0,
          Speculative: allocatedValues.Speculative ?? 0,
        }
      : { Tech: Techval, Consumer: ConsumerVal, Gold: Goldval, Energy: Energyval, Speculative: Speculativeval }

    const cash = allocatedValues?.cash ?? initialVal
    const previousEvent = chronologicalChains[Math.max(0, chronologicalIndex - 1)]?.events?.[0]
    const previousYears = getDateYears(previousEvent?.date)
    const nextYears = getDateYears(nextEv?.date)

    if (
      previousYears &&
      nextYears &&
      Number.isFinite(previousYears.end) &&
      Number.isFinite(nextYears.start) &&
      nextYears.start > previousYears.end
    ) {
      setYearTransition({
        current: previousYears.end,
        to: nextYears.start,
        nextEvent: nextEv,
        beforeValues,
        cash,
      })
      return
    }

    queueEventAnimation(nextEv, beforeValues, cash)
  }

  const handleEventNext = () => {
    if (awaitingAllocateClick) {
      setAwaitingAllocateClick(false)
      setDisplayedEventResult(null)
      const nextIndex = chronologicalIndex + 1
      setChronologicalIndex(nextIndex)
      if (nextIndex >= chronologicalChains.length) {
        setIsGameEnd(true)
      } else {
        setIsAllocating(true)
      }
    } else {
      handleregen()
    }
  }

  const goalBanner = (
    <div style={{ padding: '10px 16px', marginBottom: 16, background: '#1a3a1a', color: '#c8e6c9', fontWeight: 'bold', textAlign: 'center', border: '1px solid #2f6b2f', borderRadius: 10 }}>
      <div>You must end with at least ${GOAL_AMOUNT.toLocaleString()}.</div>
      <div>If you lose more than 25% of your portfolio, You're fired.</div>
    </div>
  )

  useEffect(() => {
    if (hasReportedEndRef.current) return
    if (!isGameEnd) return
    hasReportedEndRef.current = true
    if (typeof onGameComplete === 'function') {
      onGameComplete({
        finalMoney: totalVal,
        fired: false,
      })
    }
  }, [isGameEnd, onGameComplete, totalVal])

  const handleFiredNext = async () => {
    if (isSubmittingFiredResult) return
    setIsSubmittingFiredResult(true)
    if (typeof onGameComplete === 'function') {
      await onGameComplete({
        finalMoney: totalVal,
        fired: true,
      })
    }
  }

  if (isFired) {
    return (
      <div>
        {goalBanner}
        <h1 style={{ textAlign: 'center', color: '#c62828', marginTop: 48 }}>You're Fired!</h1>
        <p style={{ textAlign: 'center' }}>You lost more than 25% of your portfolio in one turn.</p>
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <button onClick={handleFiredNext} disabled={isSubmittingFiredResult}>
            Next
          </button>
        </div>
      </div>
    )
  }

  if (isGameEnd) {
    const metGoal = totalVal >= GOAL_AMOUNT
    return (
      <div>
        {goalBanner}
        <h1>Game Over</h1>
        <h2>Final Portfolio Value: ${totalVal.toLocaleString()}</h2>
        {metGoal ? (
          <p style={{ color: '#2e7d32', fontWeight: 'bold' }}>You met your goal of ${GOAL_AMOUNT.toLocaleString()}!</p>
        ) : (
          <p style={{ color: '#c62828', fontWeight: 'bold' }}>You needed at least ${GOAL_AMOUNT.toLocaleString()}. You fell short.</p>
        )}
      </div>
    )
  }

  if (isAllocating) {
    return (
      <Allocate
        totalVal={totalVal}
        initialVal={initialVal}
        Techval={Techval}
        ConsumerVal={ConsumerVal}
        Goldval={Goldval}
        Energyval={Energyval}
        Speculativeval={Speculativeval}
        assetStateMap={assetStateMap}
        setInitialVal={setInitialVal}
        onDone={handleAllocationContinue}
      />
    )
  }

  if (!effectiveCurrentEvent) {
    return (
      <div>
        {goalBanner}
        <h1 style={{ textAlign: 'center' }}>Loading event...</h1>
      </div>
    )
  }

  const isAnimating = eventAnimating != null
  const isTransitioningYears = yearTransition != null
  const eventImageSrc = EVENT_IMAGES_IN_ORDER[chronologicalIndex] ?? null
  const totalBefore = eventAnimating?.totalBefore ?? totalVal
  const totalAfter = eventAnimating?.newTotal ?? totalVal
  const totalChange = displayedEventResult?.totalChange ?? (totalAfter - totalBefore)
  const totalPercent = displayedEventResult?.totalPercent ?? (totalBefore > 0 ? Math.round((totalChange / totalBefore) * 100) : 0)
  const showChangeText = isAnimating || displayedEventResult

  if (isTransitioningYears) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#242424',
          zIndex: 9999,
        }}
      >
        <div
          style={{
            fontSize: 110,
            fontWeight: 900,
            color: '#ffffff',
            letterSpacing: 2,
            lineHeight: 1,
          }}
        >
          {yearTransition.current}
        </div>
      </div>
    )
  }

  return (
    <div>
      {goalBanner}
      <h1 style={{ textAlign: 'center', marginBottom: 4 }}>"{effectiveCurrentEvent?.description}"</h1>
      <div
        style={{
          textAlign: 'center',
          fontSize: 16,
          fontWeight: 500,
          fontFamily: "'Courier New', Courier, monospace",
          color: '#9aa0a6',
          marginBottom: 8,
        }}
      >
        - {effectiveCurrentEvent?.source ?? 'Unknown source'}
      </div>
      {effectiveCurrentEvent?.date && (
        <div style={{ textAlign: 'center', fontSize: 46, fontWeight: 900, color: '#a8a8a8', marginBottom: 16 }}>{effectiveCurrentEvent.date}</div>
      )}
      {eventImageSrc && (
        <div style={{ textAlign: 'center', marginBottom: 18 }}>
          <img
            src={eventImageSrc}
            alt={`Event ${chronologicalIndex + 1}`}
            style={{
              width: 'min(420px, 52vw)',
              height: 'auto',
              objectFit: 'contain',
              borderRadius: 12,
              border: '1px solid #333',
            }}
          />
        </div>
      )}

      {/* Total Portfolio - big bold centered, right below headline */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontSize: 14, color: '#888', marginBottom: 4 }}>Total Portfolio</div>
        <div style={{ fontSize: 36, fontWeight: 'bold' }}>
          $
          {isAnimating ? (
            <AnimatedValue
              start={eventAnimating.totalBefore}
              end={eventAnimating.newTotal}
              duration={ANIMATION_DURATION_MS}
            />
          ) : (
            totalVal.toLocaleString()
          )}
        </div>
        {showChangeText && totalChange !== 0 && (
          <div
            style={{
              marginTop: 4,
              fontSize: 18,
              fontWeight: 600,
              color: totalChange < 0 ? '#c62828' : '#2e7d32',
            }}
          >
            {totalChange < 0 ? (
              <>−${Math.abs(totalChange).toLocaleString()} ({totalPercent}%)</>
            ) : (
              <>+${totalChange.toLocaleString()} (+{totalPercent}%)</>
            )}
          </div>
        )}
        {effectiveCurrentEvent?.context && (
          <div
            style={{
              maxWidth: 960,
              margin: '14px auto 0 auto',
              fontSize: 20,
              fontWeight: 600,
              color: '#cfcfcf',
              lineHeight: 1.5,
            }}
          >
            {effectiveCurrentEvent.context}
          </div>
        )}
      </div>

      {/* Sector boxes - centered */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 20, marginBottom: 32 }}>
        {assetEntries.map(([name]) => {
          const before = isAnimating ? (eventAnimating.beforeValues[name] ?? 0) : (assetStateMap?.[name]?.value ?? 0)
          const after = isAnimating ? (eventAnimating.afterValues[name] ?? 0) : before
          const change = (isAnimating ? eventAnimating.changes[name] : displayedEventResult?.changes[name]) ?? { amount: 0, percent: 0 }
          const isLoss = change.amount < 0

          return (
            <div
              key={name}
              style={{
                padding: 16,
                border: '1px solid #333',
                borderRadius: 8,
                minWidth: 120,
                textAlign: 'center',
              }}
            >
              <div
                style={{ position: 'relative', display: 'inline-block', fontSize: 14, marginBottom: 6, color: '#aaa', cursor: 'help' }}
                onMouseEnter={() => setHoveredAssetName(name)}
                onMouseLeave={() => setHoveredAssetName(null)}
              >
                {name}
                {hoveredAssetName === name && ASSET_DESCRIPTIONS[name] && (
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
                      zIndex: 25,
                      textAlign: 'left',
                    }}
                  >
                    {ASSET_DESCRIPTIONS[name]}
                  </div>
                )}
              </div>
              <div style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 4 }}>
                $
                {isAnimating ? (
                  <AnimatedValue start={before} end={after} duration={ANIMATION_DURATION_MS} />
                ) : (
                  (assetStateMap?.[name]?.value ?? 0).toLocaleString()
                )}
              </div>
              {(showChangeText && change.amount !== 0) && (
                <div
                  style={{
                    fontSize: 13,
                    color: isLoss ? '#c62828' : '#2e7d32',
                    fontWeight: 600,
                  }}
                >
                  {isLoss ? (
                    <>−${Math.abs(change.amount).toLocaleString()} ({change.percent}%)</>
                  ) : (
                    <>+${change.amount.toLocaleString()} (+{change.percent}%)</>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {!isAnimating && !isTransitioningYears && (
        <div style={{ textAlign: 'center' }}>
          <button onClick={handleEventNext}>Next</button>
        </div>
      )}
    </div>
  )
}

export default Game
