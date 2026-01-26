import React from 'react'
import './Start.css'
import Events from './Events.jsx'
import { useState } from 'react'
import Allocate from './allocate.jsx'
import { calculateStabilityScore, findOffendingSector } from './utils/calculateStabilityScore.js'

function Game({
  totalVal,
  initialVal,
  Stock1val,
  Stock2val,
  Realestate,
  Bondsval,
  Cryptoval,
  Goldval,
  assetStateMap,
  setInitialVal,
}) {
  const [currentPhase, setCurrentPhase] = useState(0)
  const [eventsInPhase, setEventsInPhase] = useState(0)
  const [isPhaseTransition, setIsPhaseTransition] = useState(false)
  const [isGameEnd, setIsGameEnd] = useState(false)
  const [isAllocating, setIsAllocating] = useState(false)
  const eventsPerPhase = 10
  const [stabilityScore, setStabilityScore] = useState(0)
  const [currentChain, setCurrentChain] = useState(null)
  const [currentEventIndex, setCurrentEventIndex] = useState(0)
  const eventData = Events()

  const [lastEventId, setLastEventId] = useState(null)

  const getEventChains = (phase) => {
    if (phase === 0) return eventData.growthEventChains
    if (phase === 1) return eventData.minorDropChains
    return eventData.majorCrashChains
  }

  const selectNewChain = (phase, lastPlayedEventId = null) => {
    const allChains = getEventChains(phase)
    let availableChains = allChains

    if (lastPlayedEventId !== null) {
      availableChains = allChains.filter(chain => chain.events[0].id !== lastPlayedEventId)
    }

    // If all chains were filtered out (e.g., only one chain exists and it was the last played),
    // then we have to allow playing it again, otherwise the game would get stuck.
    if (availableChains.length === 0) {
      availableChains = allChains
    }
    
    const randomIndex = Math.floor(Math.random() * availableChains.length)
    const selectedChain = availableChains[randomIndex]
    setCurrentChain(selectedChain)
    setCurrentEventIndex(0)
    return {
      ...selectedChain.events[0],
      chainName: selectedChain.name,
      eventIndex: 0,
      totalEvents: selectedChain.events.length,
    }
  }

  const getNextEvent = () => {
    if (!currentChain) return selectNewChain(currentPhase, lastEventId)
    
    const nextIndex = currentEventIndex + 1
    if (nextIndex < currentChain.events.length) {
      setCurrentEventIndex(nextIndex)
      return {
        ...currentChain.events[nextIndex],
        chainName: currentChain.name,
        eventIndex: nextIndex,
        totalEvents: currentChain.events.length,
      }
    } else {
      return selectNewChain(currentPhase)
    }
  }

  const isLastEventInChain = () => {
    if (!currentChain || !Currentevent) return false
    return Currentevent.eventIndex === currentChain.events.length - 1
  }

  const sectordecrease = () => {
    if (!Currentevent.sectors) return
    
    Currentevent.sectors.forEach(({ name, percentage }) => {
      const asset = assetStateMap?.[name]
      if (asset && asset.setter) {
        asset.setter((prev) => Math.max(0, Math.floor(prev * percentage)))
      }
    })
  }

  const [Currentevent, setCurrentevent] = useState(() => selectNewChain(0))

  const assetEntries = assetStateMap
    ? Object.entries(assetStateMap)
    : [
        ['Stock 1', { value: Stock1val }],
        ['Stock 2', { value: Stock2val }],
        ['Real Estate', { value: Realestate }],
        ['Bonds', { value: Bondsval }],
        ['Crypto', { value: Cryptoval }],
        ['Gold', { value: Goldval }],
      ]

  const allsectors = () => {
    return Currentevent?.sectors && Currentevent.sectors.length > 1
  }

  const getSectorChangesText = () => {
    if (!Currentevent?.sectors) return ''
    return Currentevent.sectors.map(s => `${s.name}: ${s.change > 0 ? '+' : ''}${s.change}%`).join(', ')
  }

  const handleAllocationContinue = () => {
    setIsAllocating(false)

    const assetValues = {
      'Stock 1': Stock1val,
      'Stock 2': Stock2val,
      'Real Estate': Realestate,
      'Bonds': Bondsval,
      'Crypto': Cryptoval,
      'Gold': Goldval,
    };
    const cashValue = initialVal;
    const totalPortfolioValue = totalVal;

    const newScore = calculateStabilityScore(
      assetValues,
      cashValue,
      totalPortfolioValue,
      currentPhase
    );
    setStabilityScore(newScore);

    const offendingSector = findOffendingSector(assetValues);

    if (offendingSector && currentPhase > 0) {
      const punishmentChain = eventData.getNegativeEventChainForSector(offendingSector);
      setCurrentChain(punishmentChain);
      setCurrentEventIndex(0);
      const newPunishmentEvent = {
        ...punishmentChain.events[0],
        chainName: punishmentChain.name,
        eventIndex: 0,
        totalEvents: punishmentChain.events.length,
      };
      setCurrentevent(newPunishmentEvent);
      setLastEventId(newPunishmentEvent.id);
    } else {
      // Proceed as normal
      const newEventsInPhase = eventsInPhase + 1;
      if (newEventsInPhase >= eventsPerPhase) {
        if (currentPhase < 2) {
          setIsPhaseTransition(true);
          setEventsInPhase(newEventsInPhase);
        } else {
          // End of last phase
          setIsGameEnd(true);
        }
      } else {
        setEventsInPhase(newEventsInPhase);
        const nextEv = getNextEvent();
        setCurrentevent(nextEv);
        setLastEventId(nextEv.id);
      }
    }
  }

  const handleregen = () => {
    if (Currentevent?.sectors) {
      Currentevent.sectors.forEach(({ name, percentage }) => {
        const asset = assetStateMap?.[name]
        if (asset && asset.setter) {
          asset.setter((prev) => Math.max(0, Math.floor(prev * percentage)))
        }
      })
    }

    if (isLastEventInChain()) {
      setIsAllocating(true)
    } else {
      const newEventsInPhase = eventsInPhase + 1
      setEventsInPhase(newEventsInPhase)
      const nextEv = getNextEvent()
      setCurrentevent(nextEv)
      setLastEventId(nextEv.id)
    }
  }

  const handlePhaseTransition = () => {
    const nextPhase = currentPhase + 1
    setCurrentPhase(nextPhase)
    setEventsInPhase(0)
    setIsPhaseTransition(false)
    setCurrentChain(null)
    setCurrentEventIndex(0)
    const newChainEvent = selectNewChain(nextPhase);
    setCurrentevent(newChainEvent);
    setLastEventId(newChainEvent.id);
  }

  const getPhaseMessage = () => {
    const phaseMessages = [
      'phase 1 complete',
      'phase 2 complete',
      'phase 3 complete',
    ]
    return phaseMessages[currentPhase] || 'Phase Complete!'
  }

  if (isGameEnd) {
    return (
      <div className='game-screen'>
        <h1>Game Over</h1>
        <h2>Final Portfolio Value: ${totalVal}</h2>
      </div>
    );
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
        Goldval={Goldval}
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

  return (
    <div className='game-screen'>
      <div id='container'>
        {assetEntries.map(([name, asset]) => (
          <h2 key={name}>
            {name} Value: ${asset.value}
          </h2>
        ))}
        <h2>Total Portfolio: ${totalVal}</h2>
        <h2>Stability Score: {stabilityScore}</h2>
      </div>
      {Currentevent?.chainName && (
        <h2>Event Chain: {Currentevent.chainName} ({Currentevent.eventIndex + 1}/{Currentevent.totalEvents})</h2>
      )}
      <h1>{Currentevent?.description}</h1>
      <h1>Sector Changes: {getSectorChangesText()}</h1>
      <button onClick={handleregen}>Next</button>
    </div>
  )
}

export default Game
