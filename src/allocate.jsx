import { useMemo, useState, useEffect } from 'react'
import './Start.css'

function Allocate({
  totalVal,
  initialVal,
  Stock1val,
  Stock2val,
  Realestate,
  Bondsval,
  Cryptoval,
  Goldval,
  assetStateMap,
  onDone,
  setInitialVal,
}) {
  const [currentInitialVal, setCurrentInitialVal] = useState(initialVal)
  const [localStock1val, setLocalStock1val] = useState(Stock1val)
  const [localStock2val, setLocalStock2val] = useState(Stock2val)
  const [localRealestate, setLocalRealestate] = useState(Realestate)
  const [localBondsval, setLocalBondsval] = useState(Bondsval)
  const [localCryptoval, setLocalCryptoval] = useState(Cryptoval)
  const [localGoldval, setLocalGoldval] = useState(Goldval)

  const localAssetsByName = useMemo(
    () => ({
      'Stock 1': { value: localStock1val, setter: setLocalStock1val },
      'Stock 2': { value: localStock2val, setter: setLocalStock2val },
      'Real Estate': { value: localRealestate, setter: setLocalRealestate },
      Bonds: { value: localBondsval, setter: setLocalBondsval },
      Crypto: { value: localCryptoval, setter: setLocalCryptoval },
      Gold: { value: localGoldval, setter: setLocalGoldval },
    }),
    [
      localStock1val,
      localStock2val,
      localRealestate,
      localBondsval,
      localCryptoval,
      localGoldval,
    ],
  )

  const handleIncrease = (assetName) => {
    const asset = localAssetsByName[assetName]
    if (!asset || currentInitialVal < 5000) return
    asset.setter((prev) => prev + 5000)
    setCurrentInitialVal((prev) => Math.max(0, prev - 5000))
  }

  const handleDecrease = (assetName) => {
    const asset = localAssetsByName[assetName]
    if (!asset || asset.value < 5000) return
    asset.setter((prev) => Math.max(0, prev - 5000))
    setCurrentInitialVal((prev) => prev + 5000)
  }

  const handleDone = () => {
    assetStateMap['Stock 1'].setter(localStock1val)
    assetStateMap['Stock 2'].setter(localStock2val)
    assetStateMap['Real Estate'].setter(localRealestate)
    assetStateMap['Bonds'].setter(localBondsval)
    assetStateMap['Crypto'].setter(localCryptoval)
    assetStateMap['Gold'].setter(localGoldval)
    setInitialVal(currentInitialVal)

    onDone()
  }

  return (
    <div className='game-screen'>
      <div>
        <h1>Re-allocate Assets</h1>
        <h2>Money left: ${currentInitialVal}</h2>
        <h2>Total Value: ${totalVal}</h2>
        <div id='container'>
          {Object.entries(localAssetsByName).map(([assetName, asset]) => (
            <div key={assetName}>
              <h2>${asset.value}</h2>
              <h3>{assetName}</h3>
              <button onClick={() => handleIncrease(assetName)}>▲</button>
              <button onClick={() => handleDecrease(assetName)}>▼</button>
            </div>
          ))}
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
