import React from 'react'
import './Start.css'
import Events from './Events.jsx'
import { useState } from 'react'
import Allocate from './allocate.jsx'

function Game({
  totalVal,
  initialVal,
  Stock1val,
  Stock2val,
  Realestate,
  Bondsval,
  Cryptoval,
  assetStateMap,
  setInitialVal,
}) {
  const [currentPhase, setCurrentPhase] = useState(0) //number = current phase
  const [eventsInPhase, setEventsInPhase] = useState(0)
  const [isPhaseTransition, setIsPhaseTransition] = useState(false)
  const [isAllocating, setIsAllocating] = useState(false)
  const eventsPerPhase = 10

  const newevent = (phase) => {
    const eventsarray = Events()
    const randomindex = Math.floor(Math.random() * eventsarray.length)
    const selectedcat = eventsarray[randomindex]
    const phaseArrays = [
      selectedcat.growthEvents,
      selectedcat.minorDrops,
      selectedcat.majorCrashes,
    ]
    const eventslist = phaseArrays[phase]
    const eventnum = Math.floor(Math.random() * eventslist.length)
    const pickevent = eventslist[eventnum]
    return { ...pickevent, assetClass: selectedcat.assetClass }
  }

  const sectordecrease = () => {
    const currentsector = Currentevent.assetClass
    const currentasset = assetStateMap?.[currentsector]
    if (!currentasset) return
    const factor = Currentevent.percentage
    currentasset.setter((prev) => Math.max(0, Math.floor(prev * factor)))
  }

  const [Currentevent, setCurrentevent] = useState(newevent(0))

  const assetEntries = assetStateMap
    ? Object.entries(assetStateMap)
    : [
        ['Stock 1', { value: Stock1val }],
        ['Stock 2', { value: Stock2val }],
        ['Real Estate', { value: Realestate }],
        ['Bonds', { value: Bondsval }],
        ['Crypto', { value: Cryptoval }],
      ]

  const allsectors = () => {
    return Currentevent?.sector === 'All'
  }

  const handleAllocationContinue = () => {
    setIsAllocating(false)
    sectordecrease()
    const newEventsInPhase = eventsInPhase + 1

    if (newEventsInPhase >= eventsPerPhase && currentPhase < 2) {
      setIsPhaseTransition(true)
      setEventsInPhase(newEventsInPhase)
    } else {
      setEventsInPhase(newEventsInPhase)
      setCurrentevent(newevent(currentPhase))
    }
  }

  const handleregen = () => {
    setIsAllocating(true)
  }

  const handlePhaseTransition = () => {
    setCurrentPhase(currentPhase + 1)
    setEventsInPhase(0)
    setIsPhaseTransition(false)
    setCurrentevent(newevent(currentPhase + 1))
  }

  const getPhaseMessage = () => {
    const phaseMessages = [
      'phase 1 complete',
      'phase 2 complete',
      'phase 3 complete',
    ]
    return phaseMessages[currentPhase] || 'Phase Complete!'
  }

  if (isAllocating) {
    return (
      <Allocate
        totalVal={totalVal}
        initialVal={initialVal}
        Stock1val={Stock1val}
        Stock2val={Stock2val}
        Realestate={Realestate}
        Bondsval={Bondsval}
        Cryptoval={Cryptoval}
        assetStateMap={assetStateMap}
        setInitialVal={setInitialVal}
        onDone={handleAllocationContinue}
      />
    )
  }

  if (isPhaseTransition) {
    return (
      <div className='game-screen'>
        <h1>{getPhaseMessage()}</h1>
        <button onClick={handlePhaseTransition}>Continue to Next Phase</button>
      </div>
    )
  }

  if (allsectors())
    return (
      <div className='game-screen'>
        <div id='container'>
          {assetEntries.map(([name, asset]) => (
            <h2 key={name}>
              {name} Value: ${asset.value}
            </h2>
          ))}
          <h2>Total Portfolio: ${totalVal}</h2>
        </div>
        <h1>{Currentevent.description}</h1>
        <h1>{Currentevent.sector} sectors changes by: {Currentevent.change}%</h1>
        <button onClick={handleregen}>Next</button>
      </div>
    )
  else
    return (
      <div className='game-screen'>
        <div id='container'>
          {assetEntries.map(([name, asset]) => (
            <h2 key={name}>
              {name} Value: ${asset.value}
            </h2>
          ))}
          <h2>Total Portfolio: ${totalVal}</h2>
        </div>
        <h1>{Currentevent.description}</h1>
        <h1>{Currentevent.sector} sector changes by: {Currentevent.change}%</h1>
        <button onClick={handleregen}>Next</button>
      </div>
    )
}

export default Game
