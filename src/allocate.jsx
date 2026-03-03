import { useCallback, useMemo, useRef, useState } from 'react'
import './Start.css'
import AllocationBars from './AllocationBars.jsx'
import GoalTimerBanner from './GoalTimerBanner.jsx'
import { useCountdown } from './hooks/useCountdown.js'

function Allocate({
  totalVal,
  initialVal,
  Techval,
  ConsumerVal,
  Goldval,
  Energyval,
  Speculativeval,
  assetStateMap,
  onDone,
  setInitialVal,
}) {
  const [localTechval, setLocalTechval] = useState(Techval)
  const [localConsumerVal, setLocalConsumerVal] = useState(ConsumerVal)
  const [localGoldval, setLocalGoldval] = useState(Goldval)
  const [localEnergyval, setLocalEnergyval] = useState(Energyval)
  const [localSpeculativeval, setLocalSpeculativeval] = useState(Speculativeval)

  const localAssetsByName = useMemo(
    () => ({
      Tech: { value: localTechval, setter: setLocalTechval },
      Consumer: { value: localConsumerVal, setter: setLocalConsumerVal },
      Gold: { value: localGoldval, setter: setLocalGoldval },
      Energy: { value: localEnergyval, setter: setLocalEnergyval },
      Speculative: { value: localSpeculativeval, setter: setLocalSpeculativeval },
    }),
    [
      localTechval,
      localConsumerVal,
      localGoldval,
      localEnergyval,
      localSpeculativeval,
    ],
  )

  const totalAllocated = Object.values(localAssetsByName).reduce(
    (sum, asset) => sum + (asset?.value ?? 0),
    0
  )
  const currentInitialVal = Math.max(0, totalVal - totalAllocated)
  const hasCompletedRef = useRef(false)

  const handleAssetValueChange = (assetName, newValue) => {
    localAssetsByName[assetName]?.setter(newValue)
  }

  const handleDone = useCallback(() => {
    if (hasCompletedRef.current) return
    hasCompletedRef.current = true

    assetStateMap.Tech.setter(localTechval)
    assetStateMap.Consumer.setter(localConsumerVal)
    assetStateMap.Gold.setter(localGoldval)
    assetStateMap.Energy.setter(localEnergyval)
    assetStateMap.Speculative.setter(localSpeculativeval)
    setInitialVal(currentInitialVal)

    onDone({
      Tech: localTechval,
      Consumer: localConsumerVal,
      Gold: localGoldval,
      Energy: localEnergyval,
      Speculative: localSpeculativeval,
      cash: currentInitialVal,
    })
  }, [
    assetStateMap.Consumer,
    assetStateMap.Energy,
    assetStateMap.Gold,
    assetStateMap.Speculative,
    assetStateMap.Tech,
    currentInitialVal,
    localConsumerVal,
    localEnergyval,
    localGoldval,
    localSpeculativeval,
    localTechval,
    onDone,
    setInitialVal,
  ])

  const secondsLeft = useCountdown(60, handleDone)

  return (
    <div className='game-screen'>
      <GoalTimerBanner secondsLeft={secondsLeft} />
      <div>
        <h1>Re-allocate Assets</h1>
        <h2>Money left: ${currentInitialVal.toLocaleString()}</h2>
        <h2>Total Value: ${totalVal.toLocaleString()}</h2>

        <div id='container'>
          <AllocationBars
            assetsByName={localAssetsByName}
            totalBudget={totalVal}
            onAssetValueChange={handleAssetValueChange}
          />
        </div>
      </div>
      <div>
        <button className='startbtn' onClick={handleDone}>
          Continue
        </button>
      </div>
    </div>
  )
}

export default Allocate
