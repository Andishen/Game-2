import { useMemo, useState } from 'react'

import AllocationBars from './AllocationBars.jsx'
import Game from './Game.jsx'

const INITIAL_TOTAL = 50000
function Start() {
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

  const handleAssetValueChange = (assetName, newValue) => {
    assetsByName[assetName]?.setter(newValue)
  }

  const handleStart = () => {
    setinitialVal(moneyLeft)
    setHasStarted(true)
  }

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
      />
    )
  }

  return (
    <>
      <div style={{ padding: '10px 16px', marginBottom: 16, background: '#1a3a1a', color: '#c8e6c9', fontWeight: 'bold', textAlign: 'center', border: '1px solid #2f6b2f', borderRadius: 10 }}>
        <div>You must end with at least $70,000.</div>
        <div>If you lose more than 25% of your portfolio, You're fired.</div>
      </div>
      <div>
        <h1>Please Allocate Assets</h1>
        <h2>Money left: ${moneyLeft}</h2>
        <h2>Total Value: ${INITIAL_TOTAL}</h2>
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
    </>
  )
}

export default Start
