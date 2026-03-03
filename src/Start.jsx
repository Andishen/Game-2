import { useCallback, useMemo, useRef, useState } from 'react'

import AllocationBars from './AllocationBars.jsx'
import Game from './Game.jsx'
import GoalTimerBanner from './GoalTimerBanner.jsx'
import { useCountdown } from './hooks/useCountdown.js'

const INITIAL_TOTAL = 50000

function Start({ onGameComplete }) {
  const [hasStarted, setHasStarted] = useState(false)
  const [initialVal, setinitialVal] = useState(INITIAL_TOTAL)
  const [Techval, setTechval] = useState(0)
  const [ConsumerVal, setConsumerVal] = useState(0)
  const [Goldval, setGoldval] = useState(0)
  const [Energyval, setEnergyval] = useState(0)
  const [Speculativeval, setSpeculativeval] = useState(0)

  const assetsByName = useMemo(
    () => ({
      Tech: { value: Techval, setter: setTechval },
      Consumer: { value: ConsumerVal, setter: setConsumerVal },
      Gold: { value: Goldval, setter: setGoldval },
      Energy: { value: Energyval, setter: setEnergyval },
      Speculative: { value: Speculativeval, setter: setSpeculativeval },
    }),
    [Techval, ConsumerVal, Goldval, Energyval, Speculativeval],
  )

  const totalAllocated = Techval + ConsumerVal + Goldval + Energyval + Speculativeval
  const moneyLeft = Math.max(0, INITIAL_TOTAL - totalAllocated)
  const totalVal = initialVal + totalAllocated
  const hasStartedRef = useRef(false)

  const handleAssetValueChange = (assetName, newValue) => {
    assetsByName[assetName]?.setter(newValue)
  }

  const handleStart = useCallback(() => {
    if (hasStartedRef.current) return
    hasStartedRef.current = true
    setinitialVal(moneyLeft)
    setHasStarted(true)
  }, [moneyLeft])
  const secondsLeft = useCountdown(60, handleStart)

  if (hasStarted) {
    return (
      <Game
        totalVal={totalVal}
        initialVal={initialVal}
        Techval={Techval}
        ConsumerVal={ConsumerVal}
        Goldval={Goldval}
        Energyval={Energyval}
        Speculativeval={Speculativeval}
        assetStateMap={assetsByName}
        setInitialVal={setinitialVal}
        onGameComplete={onGameComplete}
      />
    )
  }

  return (
    <div>
      <GoalTimerBanner secondsLeft={secondsLeft} />
      <div>
        <h1>Please Allocate Assets</h1>
        <h2>Money left: ${moneyLeft.toLocaleString()}</h2>
        <h2>Total Value: ${INITIAL_TOTAL.toLocaleString()}</h2>
      </div>
      <div id='container'>
        <AllocationBars
          assetsByName={assetsByName}
          totalBudget={INITIAL_TOTAL}
          onAssetValueChange={handleAssetValueChange}
        />
      </div>
      <div>
        <button
          style={{ padding: '10px 20px', marginTop: '30px' }}
          onClick={handleStart}
        >
          Start
        </button>
      </div>
    </div>
  )
}

export default Start
