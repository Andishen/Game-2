import { useMemo, useState } from 'react'
import './Start.css'
import AllocationBars from './AllocationBars.jsx'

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

  const handleAssetValueChange = (assetName, newValue) => {
    localAssetsByName[assetName]?.setter(newValue)
  }

  const handleDone = () => {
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
  }

  return (
    <div className='game-screen'>
      <div>
        <h1>Re-allocate Assets</h1>
        <h2>Money left: ${currentInitialVal}</h2>
        <h2>Total Value: ${totalVal}</h2>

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
