import { useEffect, useMemo, useState } from 'react'
import './Start.css'
import Game from './Game.jsx'

function Start() {
  const [hasStarted, setHasStarted] = useState(false)
  const [totalVal, setTotalVal] = useState(50000)
  const [initialVal, setinitialVal] = useState(50000)
  const [Stock1val, setStock1val] = useState(0)
  const [Stock2val, setStock2val] = useState(0)
  const [Realestate, setRealestate] = useState(0)
  const [Bondsval, setBondsval] = useState(0)
  const [Cryptoval, setCryptoval] = useState(0)
  const [Goldval, setGoldval] = useState(0)

  const assetsByName = useMemo(
    () => ({
      'Stock 1': { value: Stock1val, setter: setStock1val },
      'Stock 2': { value: Stock2val, setter: setStock2val },
      'Real Estate': { value: Realestate, setter: setRealestate },
      Bonds: { value: Bondsval, setter: setBondsval },
      Crypto: { value: Cryptoval, setter: setCryptoval },
      Gold: { value: Goldval, setter: setGoldval },
    }),
    [Stock1val, Stock2val, Realestate, Bondsval, Cryptoval, Goldval],
  )

  useEffect(() => {
    setTotalVal(
      initialVal + Stock1val + Stock2val + Realestate + Bondsval + Cryptoval + Goldval,
    )
  }, [initialVal, Stock1val, Stock2val, Realestate, Bondsval, Cryptoval, Goldval])

  const handleIncrease = (assetName) => {
    const asset = assetsByName[assetName]
    if (!asset || initialVal < 5000) return
    asset.setter((prev) => prev + 5000)
    setinitialVal((prev) => Math.max(0, prev - 5000))
  }

  const handleDecrease = (assetName) => {
    const asset = assetsByName[assetName]
    if (!asset || asset.value < 5000) return
    asset.setter((prev) => Math.max(0, prev - 5000))
    setinitialVal((prev) => prev + 5000)
  }

  if (hasStarted) {
    return (
      <Game
        totalVal={totalVal}
        initialVal={initialVal}
        Stock1val={Stock1val}
        Stock2val={Stock2val}
        Realestate={Realestate}
        Bondsval={Bondsval}
        Cryptoval={Cryptoval}
        Goldval={Goldval}
        assetStateMap={assetsByName}
        setInitialVal={setinitialVal}
      />
    )
  }

  return (
    <>
      <div>
        <h1>Please Allocate Assets</h1>
        <h2>Money left: ${initialVal}</h2>
        <h2>Total Value: ${totalVal}</h2>
        <div id='container'>
          {Object.entries(assetsByName).map(([assetName, asset]) => (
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
        <button
          className='startbtn'
          onClick={() => setHasStarted(true)}
        >
          Start
        </button>
      </div>
    </>
  )
}

export default Start
